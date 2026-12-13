// 行内代码逐行校验与修复：
// 以「去掉代码跨度后的文本」为键，若目标行与干净行文本完全一致但代码跨度不同，视为错误跨度，
// 在干净行跨度唯一时自动替换；否则列入人工清单。
const fs = require('fs');
const path = require('path');
const { SECTIONS, SRC, parseFm } = require('./sections.cjs');
const { renderLiquid } = require('./liquid.cjs');
const { loadJson, INTEG_DIR, loadActions, loadSiteData, buildIntegrationFm, buildPageFm, buildPageCtx } = require('./context.cjs');

const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const siteData = loadSiteData();
const siteCtx = { actions: loadActions(), data: { glossary: siteData.glossary }, integrations: siteData.integrations };
const BODY_PATCHES = [
  [/^(\s*)- Search for \*\*(.+?)\*\* and select it\./gm, '$1- 搜索 **$2** 并选择它。'],
  [/Follow the instructions on screen to complete the setup\./g, '按照屏幕上的说明完成设置。'],
  [/\[Read more about (_[^_]+_)\]\(/g, '[了解更多：$1]('],
  [/href="\/integrations\//g, 'href="/home-assistant/integrations/'],
  [/\/home-assistant\/docs\/configuration\/customizing-devices/g, '/home-assistant/docs/configuration/customizing-entities'],
  [/\/home-assistant\/docs\/(?:configuration|automation)\/templating/g, '/home-assistant/docs/templating'],
  [/\/home-assistant\/integrations\/telegram(?![\w-])/g, '/home-assistant/integrations/telegram_bot'],
  [/\/home-assistant\/integrations\/automation(?![\w-])/g, '/home-assistant/docs/automation'],
  [/^```config\/media_extractor\/cookies\.txt```$/gm, '`config/media_extractor/cookies.txt`'],
];
const CORE_VERSIONS = fs.readdirSync(path.join(SRC, 'changelogs'))
  .map((f) => (f.match(/^core-(\d{4}\.\d+)\.markdown$/) || [])[1])
  .filter(Boolean)
  .sort((a, b) => {
    const [ya, ma] = a.split('.').map(Number);
    const [yb, mb] = b.split('.').map(Number);
    return yb - ya || mb - ma;
  });
const CURRENT_VERSION = CORE_VERSIONS.length ? `${CORE_VERSIONS[0]}.0` : '2026.12.0';
const APPLY = process.argv.includes('--apply');

function renderClean(sec, rel) {
  const srcPath = ['.markdown', '.md'].map((e) => path.join(SRC, sec.src, `${rel}${e}`)).find((p) => fs.existsSync(p));
  if (!srcPath) return null;
  const { attrs, body } = parseFm(fs.readFileSync(srcPath, 'utf8'));
  let fm;
  if (sec.kind === 'integration') fm = buildIntegrationFm(attrs, loadJson(path.join(INTEG_DIR, `${attrs.ha_domain || rel}.json`)), attrs.title);
  else { fm = buildPageFm(attrs, sec.kind); if (!fm.title) fm.title = attrs.title || rel; }
  let out = renderLiquid(body, { ...buildPageCtx(fm), site: siteCtx }, []);
  out = out.replace(/\{\{current_version\}\}/g, CURRENT_VERSION);
  for (const [re, to] of BODY_PATCHES) out = out.replace(re, to);
  if (((out.match(/^\s*```/gm) || []).length) % 2 === 1) out = `${out.replace(/\s+$/, '')}\n\`\`\``;
  return out.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+$/gm, '');
}

const SPAN_RE = /`[^`\n]+`/g;
function lineInfo(text) {
  const lines = text.split('\n');
  const out = [];
  let inFence = false;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^\s*```/.test(l)) { inFence = !inFence; continue; }
    if (inFence) continue;
    if (!l.includes('`')) continue;
    const spans = l.match(SPAN_RE) || [];
    if (!spans.length) continue;
    out.push({ idx: i, key: l.replace(SPAN_RE, '\u0001'), spans, raw: l });
  }
  return out;
}

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (/\.md$/.test(e.name)) out.push(p);
  }
  return out;
}

const stats = { filesFixed: 0, linesFixed: 0, ambiguous: [], missingKeys: new Set() };
for (const sec of SECTIONS) {
  const tgtDir = path.join(TGT, sec.tgt);
  if (!fs.existsSync(tgtDir)) continue;
  for (const tp of walk(tgtDir)) {
    const rel = path.relative(tgtDir, tp).replace(/\.md$/, '').replace(/\\/g, '/');
    const clean = renderClean(sec, rel);
    if (clean === null) continue;
    const cInfo = lineInfo(clean);
    if (!cInfo.length) continue;
    const cMap = new Map();
    for (const x of cInfo) {
      const arr = cMap.get(x.key) || [];
      arr.push(x.spans);
      cMap.set(x.key, arr);
    }
    const lines = fs.readFileSync(tp, 'utf8').replace(/\r\n/g, '\n').split('\n');
    const tInfo = lineInfo(lines.join('\n'));
    let changed = false;
    // 按 key 分组，按出现顺序与干净行一一对应
    const byKey = new Map();
    for (const t of tInfo) {
      if (!cMap.has(t.key)) continue;
      const arr = byKey.get(t.key) || [];
      arr.push(t);
      byKey.set(t.key, arr);
    }
    for (const [key, tList] of byKey) {
      const cList = cMap.get(key);
      if (cList.length !== tList.length) {
        stats.ambiguous.push({ file: rel, line: tList[0].raw.trim().slice(0, 100), targetSpans: tList.map((t) => t.spans), cleanSpans: cList, note: `出现次数 ${tList.length}≠${cList.length}` });
        continue;
      }
      for (let n = 0; n < tList.length; n++) {
        const t = tList[n];
        const s = cList[n];
        if (s.length !== t.spans.length) {
          stats.ambiguous.push({ file: rel, line: lines[t.idx].trim().slice(0, 100), targetSpans: t.spans, cleanSpans: s });
          continue;
        }
        if (s.every((v, i) => v === t.spans[i])) continue;
        const segs = [];
        let last = 0;
        for (const m of t.raw.matchAll(SPAN_RE)) { segs.push(t.raw.slice(last, m.index)); last = m.index + m[0].length; }
        segs.push(t.raw.slice(last));
        let out = segs[0];
        for (let k = 0; k < s.length; k++) out += s[k] + segs[k + 1];
        if (out !== lines[t.idx]) {
          lines[t.idx] = out;
          changed = true;
          stats.linesFixed++;
        }
      }
    }
    if (changed) {
      stats.filesFixed++;
      if (APPLY) fs.writeFileSync(tp, lines.join('\n').replace(/\n+$/, '\n'), 'utf8');
    }
  }
}

console.log(`模式: ${APPLY ? 'APPLY' : 'REPORT'}；替换跨度行: ${stats.linesFixed} / 文件: ${stats.filesFixed}；歧义: ${stats.ambiguous.length}`);
for (const a of stats.ambiguous.slice(0, 25)) {
  console.log(`  ${a.file} :: ${a.line}\n     目标 ${JSON.stringify(a.targetSpans)} → 干净 ${JSON.stringify(Array.isArray(a.cleanSpans[0]) ? a.cleanSpans.slice(0, 3) : a.cleanSpans)}`);
}
fs.writeFileSync(path.join(__dirname, 'inline-code-repair-report.json'), JSON.stringify({ stats, ambiguous: stats.ambiguous }, null, 2), 'utf8');
