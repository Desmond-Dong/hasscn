// 修复「整行 undefined」：丢失的围栏代码块按「块序数对齐」从干净渲染中找回
const fs = require('fs');
const path = require('path');
const { SECTIONS, SRC, parseFm } = require('./sections.cjs');
const { renderLiquid } = require('./liquid.cjs');
const { loadJson, INTEG_DIR, loadActions, loadSiteData, buildIntegrationFm, buildPageFm, buildPageCtx } = require('./context.cjs');

const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const siteData = loadSiteData();
const siteCtx = { actions: loadActions(), data: { glossary: siteData.glossary }, integrations: siteData.integrations };
const APPLY = process.argv.includes('--apply');
const cats = require('./undefined-flag-cats.json');

const BODY_PATCHES = [
  [/^(\s*)- Search for \*\*(.+?)\*\* and select it\./gm, '$1- 搜索 **$2** 并选择它。'],
  [/Follow the instructions on screen to complete the setup\./g, '按照屏幕上的说明完成设置。'],
  [/\[Read more about (_[^_]+_)\]/g, '[了解更多：$1]'],
  [/href="\/integrations\//g, 'href="/home-assistant/integrations/'],
];

function renderClean(sec, rel) {
  const srcPath = ['.markdown', '.md']
    .map((ext) => path.join(SRC, sec.src, `${rel}${ext}`)).find((p) => fs.existsSync(p));
  const { attrs, body } = parseFm(fs.readFileSync(srcPath, 'utf8'));
  let fm;
  if (sec.kind === 'integration') fm = buildIntegrationFm(attrs, loadJson(path.join(INTEG_DIR, `${attrs.ha_domain || rel}.json`)), attrs.title);
  else { fm = buildPageFm(attrs, sec.kind); if (!fm.title) fm.title = attrs.title || rel; }
  let out = renderLiquid(body, { ...buildPageCtx(fm), site: siteCtx }, []);
  for (const [re, to] of BODY_PATCHES) out = out.replace(re, to);
  return out.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+$/gm, '');
}

const byFile = {};
for (const e of cats.loneUndefined) {
  const m = e.match(/^(.*?):(\d+) :: /);
  (byFile[m[1]] = byFile[m[1]] || []).push(Number(m[2]) - 1);
}

const stats = { fixed: 0, flagged: [] };
for (const [file, lineIdxs] of Object.entries(byFile)) {
  const secTgt = file.split(/[\\/]/)[0];
  const sec = SECTIONS.find((s) => s.tgt === secTgt);
  const rel = file.split(/[\\/]/).slice(1).join('/').replace(/\.md$/, '');
  const cleanLines = renderClean(sec, rel).split('\n');

  const cleanBlocks = [];
  for (let i = 0; i < cleanLines.length; i++) {
    if (!/^\s*```/.test(cleanLines[i])) continue;
    let j = i + 1;
    while (j < cleanLines.length && !/^\s*```/.test(cleanLines[j])) j++;
    if (j < cleanLines.length) { cleanBlocks.push({ s: i, e: j }); i = j; }
  }

  const lines = fs.readFileSync(path.join(TGT, file), 'utf8').split('\n');
  // 目标文件存活的围栏块区间
  const aliveBlocks = [];
  for (let i = 0; i < lines.length; i++) {
    if (!/^\s*```/.test(lines[i])) continue;
    let j = i + 1;
    while (j < lines.length && !/^\s*```/.test(lines[j])) j++;
    if (j < lines.length) { aliveBlocks.push({ s: i, e: j }); i = j; }
  }

  const reps = [];
  for (const idx of lineIdxs) {
    if (lines[idx].trim() !== 'undefined') { stats.flagged.push(`${file}:${idx + 1} 行已变化`); continue; }
    const ordinal = aliveBlocks.filter((b) => b.e < idx).length;
    const blk = cleanBlocks[ordinal];
    if (!blk) { stats.flagged.push(`${file}:${idx + 1} 无对应块(序数 ${ordinal}/${cleanBlocks.length})`); continue; }
    reps.push({ idx, text: cleanLines.slice(blk.s, blk.e + 1).join('\n') });
  }
  for (const r of reps.sort((a, b) => b.idx - a.idx)) {
    lines.splice(r.idx, 1, ...r.text.split('\n'));
    stats.fixed++;
  }
  if (APPLY && reps.length) fs.writeFileSync(path.join(TGT, file), lines.join('\n'), 'utf8');
}

console.log(`模式: ${APPLY ? 'APPLY' : 'REPORT'}`);
console.log(`围栏块找回: ${stats.fixed} 处；未匹配: ${stats.flagged.length}`);
console.log(stats.flagged.slice(0, 12).join('\n'));
