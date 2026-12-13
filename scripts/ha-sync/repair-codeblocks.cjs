// 修复：目标文件围栏代码块内容错位/丢失（代码不翻译，应以干净渲染为准）
// 策略：块数一致时按序逐块比对，内容不同则用干净块替换；块数不一致时进入人工清单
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

function blockRanges(lines) {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (!/^\s*```/.test(lines[i])) continue;
    let j = i + 1;
    while (j < lines.length && !/^\s*```\s*$/.test(lines[j])) j++;
    if (j >= lines.length) break;
    out.push({ s: i, e: j });
    i = j;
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

const reportJson = require('./codeblocks-report.json');
const stats = { fixedFiles: 0, fixedBlocks: 0, manual: [] };

for (const entry of reportJson) {
  const file = entry.file;
  const secTgt = file.split('/')[0];
  const sec = SECTIONS.find((s) => s.tgt === secTgt);
  const rel = file.split('/').slice(1).join('/').replace(/\.md$/, '');
  const clean = renderClean(sec, rel);
  const cleanLines = clean.split('\n');
  const cleanBlocks = blockRanges(cleanLines);

  const tp = path.join(TGT, file);
  const lines = fs.readFileSync(tp, 'utf8').replace(/\r\n/g, '\n').split('\n');
  const tBlocks = blockRanges(lines);

  if (tBlocks.length !== cleanBlocks.length) {
    stats.manual.push(`${file}: 块数 ${tBlocks.length} ≠ 干净 ${cleanBlocks.length}`);
    continue;
  }
  const reps = [];
  for (let i = 0; i < tBlocks.length; i++) {
    const tb = tBlocks[i], cb = cleanBlocks[i];
    const tText = lines.slice(tb.s, tb.e + 1).join('\n');
    const cText = cleanLines.slice(cb.s, cb.e + 1).join('\n');
    if (tText !== cText) {
      reps.push({ t: tb, cText, previewT: lines.slice(tb.s + 1, tb.s + 4), previewC: cleanLines.slice(cb.s + 1, cb.s + 4) });
    }
  }
  if (!reps.length) continue;
  console.log(`\n## ${file}  替换 ${reps.length} 块`);
  for (const r of reps.slice(0, 3)) {
    console.log(`  旧: ${JSON.stringify(r.previewT[0] || '')}`);
    console.log(`  新: ${JSON.stringify(r.previewC[0] || '')}`);
  }
  stats.fixedFiles++;
  stats.fixedBlocks += reps.length;
  if (APPLY) {
    for (const r of reps.sort((a, b) => b.t.s - a.t.s)) {
      lines.splice(r.t.s, r.t.e - r.t.s + 1, ...r.cText.split('\n'));
    }
    fs.writeFileSync(tp, lines.join('\n').replace(/\n+$/, '\n'), 'utf8');
  }
}

console.log(`\n可修复文件: ${stats.fixedFiles}；块: ${stats.fixedBlocks}；需人工: ${stats.manual.length}`);
stats.manual.forEach((m) => console.log('  人工:', m));
fs.writeFileSync(path.join(__dirname, 'codeblocks-repair-report.json'), JSON.stringify(stats, null, 2), 'utf8');
