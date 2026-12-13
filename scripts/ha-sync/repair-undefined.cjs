// 回填修复：目标文件中被误还原成 undefined 的行内代码/代码块
// 方法：用修复后的管线重渲 fork 原文，逐行以「代码跨度 ↔ undefined 占位」键匹配后原位填回
// 不重写整文件，保留翻译与手工修改
const fs = require('fs');
const path = require('path');
const { SECTIONS, SRC, parseFm } = require('./sections.cjs');
const { renderLiquid } = require('./liquid.cjs');
const { loadJson, INTEG_DIR, loadActions, loadSiteData, buildIntegrationFm, buildPageFm, buildPageCtx } = require('./context.cjs');

const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const siteData = loadSiteData();
const siteCtx = { actions: loadActions(), data: { glossary: siteData.glossary }, integrations: siteData.integrations };
const APPLY = process.argv.includes('--apply');

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (/\.(md|markdown)$/.test(e.name)) out.push(p);
  }
  return out;
}

// 复刻 run.cjs 的 patchRendered（只需文本改写部分）
const BODY_PATCHES = [
  [/^(\s*)- Search for \*\*(.+?)\*\* and select it\./gm, '$1- 搜索 **$2** 并选择它。'],
  [/Follow the instructions on screen to complete the setup\./g, '按照屏幕上的说明完成设置。'],
  [/\[Read more about (_[^_]+_)\]/g, '[了解更多：$1]'],
  [/href="\/integrations\//g, 'href="/home-assistant/integrations/'],
];
function patchRendered(body) {
  let out = body.replace(/<summary>([^<]+)<\/summary>/g, (m, t) => m);
  for (const [re, to] of BODY_PATCHES) out = out.replace(re, to);
  return out;
}

const stats = { fixedFiles: 0, fixedLines: 0, flagged: [], noSource: [] };
const MARK = '\u0001';
const SPAN_RE = /`[^`\n]*`/g;

for (const sec of SECTIONS) {
  const tgtDir = path.join(TGT, sec.tgt);
  const srcDir = path.join(SRC, sec.src);
  for (const tp of walk(tgtDir)) {
    const raw = fs.readFileSync(tp, 'utf8');
    if (!raw.includes('undefined')) continue;
    const rel = path.relative(tgtDir, tp).replace(/\.md$/, '').replace(/\\/g, '/');
    const srcPath = ['.markdown', '.md'].map((ext) => path.join(srcDir, `${rel}${ext}`)).find((p) => fs.existsSync(p));
    if (!srcPath) { stats.noSource.push(path.relative(TGT, tp)); continue; }

    // 渲染干净版本
    const { attrs, body: forkBody } = parseFm(fs.readFileSync(srcPath, 'utf8'));
    let fm;
    if (sec.kind === 'integration') {
      const domain = attrs.ha_domain || rel;
      fm = buildIntegrationFm(attrs, loadJson(path.join(INTEG_DIR, `${domain}.json`)), attrs.title);
    } else {
      fm = buildPageFm(attrs, sec.kind);
      if (!fm.title) fm.title = attrs.title || rel;
    }
    const cleanBody = patchRendered(renderLiquid(forkBody, { ...buildPageCtx(fm), site: siteCtx }, []))
      .replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+$/gm, '');
    const cleanLines = cleanBody.split('\n');

    const lines = raw.split('\n');
    let changed = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!line.includes('undefined')) continue;
      const n = (line.match(/undefined/g) || []).length;
      const tKey = line.replace(/undefined/g, MARK).trim();

      let cand = null;
      for (const cl of cleanLines) {
        const spans = cl.match(SPAN_RE) || [];
        if (spans.length !== n) continue;
        const cKey = cl.replace(SPAN_RE, MARK).trim();
        if (cKey === tKey) { cand = { spans }; break; }
      }
      if (!cand) {
        stats.flagged.push(`${path.relative(TGT, tp)}:${i + 1} :: ${line.trim().slice(0, 90)}`);
        continue;
      }
      const parts = line.split('undefined');
      let rebuilt = parts[0];
      for (let k = 1; k < parts.length; k++) rebuilt += cand.spans[k - 1] + parts[k];
      if (rebuilt !== line) { lines[i] = rebuilt; changed = true; stats.fixedLines++; }
    }
    if (changed) {
      stats.fixedFiles++;
      if (APPLY) fs.writeFileSync(tp, lines.join('\n'), 'utf8');
    }
  }
}

console.log(`模式: ${APPLY ? 'APPLY' : 'REPORT'}`);
console.log(`可自动回填: ${stats.fixedLines} 行 / ${stats.fixedFiles} 文件`);
console.log(`无 fork 源文件: ${stats.noSource.length}`, stats.noSource.slice(0, 5));
console.log(`无法匹配(需人工): ${stats.flagged.length}`);
const byFile = {};
for (const f of stats.flagged) { const k = f.split(':')[0]; byFile[k] = (byFile[k] || 0) + 1; }
console.log('人工清单按文件:', Object.entries(byFile).sort((a, b) => b[1] - a[1]).slice(0, 12));
fs.writeFileSync(path.join(__dirname, 'undefined-repair-report.json'), JSON.stringify(stats, null, 2), 'utf8');
