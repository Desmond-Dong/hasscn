// 覆盖率检查：fork 干净渲染的正文行有多少出现在目标文件中（发现过旧内容/丢失内容）
const fs = require('fs');
const path = require('path');
const { SECTIONS, SRC, parseFm } = require('./sections.cjs');
const { renderLiquid } = require('./liquid.cjs');
const { collapseGloss, spaceCjkLatin } = require('./text-normalize.cjs');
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
  out = collapseGloss(out);
  out = spaceCjkLatin(out);
  return out.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+$/gm, '');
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

// 比较时忽略链接目标差异（外链化/剥离后的链接文字保持不变）
const normLine = (l) => l
  .replace(/\[([^\]\n]+)\]\([^)\s]*\)/g, '$1')
  .replace(/(href|src)="[^"]*"/gi, '$1')
  .replace(/\s+/g, ' ')
  .trim();

const rows = [];
// 手工/脚本生成的跳转页不按源文覆盖率校验
const SKIP = new Set(['changelogs/index']);
for (const sec of SECTIONS) {
  const tgtDir = path.join(TGT, sec.tgt);
  if (!fs.existsSync(tgtDir)) continue;
  for (const tp of walk(tgtDir)) {
    const rel = path.relative(tgtDir, tp).replace(/\.md$/, '').replace(/\\/g, '/');
    if (SKIP.has(`${sec.tgt}/${rel}`)) continue;
    const clean = renderClean(sec, rel);
    if (clean === null) continue;
    const cl = clean.split('\n').map(normLine).filter((l) => l.length >= 6);
    if (!cl.length) continue;
    const targetText = fs.readFileSync(tp, 'utf8');
    const tLines = new Set(targetText.split('\n').map(normLine));
    const missing = cl.filter((l) => !tLines.has(l));
    const cov = 1 - missing.length / cl.length;
    if (cov < 0.85) rows.push({ file: path.relative(TGT, tp).replace(/\\/g, '/'), cov: Number(cov.toFixed(2)), cleanLines: cl.length, missing: missing });
  }
}

rows.sort((a, b) => a.cov - b.cov);
console.log(`覆盖率 <85% 的文件: ${rows.length}`);
for (const r of rows.slice(0, 50)) {
  console.log(`\n## ${r.file}  cov=${r.cov} (${r.cleanLines} 行)`);
  for (const m of r.missing.slice(0,3)) console.log('   缺: ' + m.slice(0, 110));
}
fs.writeFileSync(path.join(__dirname, 'coverage-report.json'), JSON.stringify(rows, null, 2), 'utf8');
