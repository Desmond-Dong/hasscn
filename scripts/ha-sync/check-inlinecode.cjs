// 校验：行内代码跨度是否与干净渲染一致（代码/域名/键名不翻译，应保留）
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

// 去掉围栏块后统计行内代码
function inlineSpans(text) {
  const lines = text.split('\n');
  const spans = [];
  let inFence = false;
  for (const l of lines) {
    if (/^\s*```/.test(l)) { inFence = !inFence; continue; }
    if (inFence) continue;
    for (const m of l.matchAll(/`([^`\n]+)`/g)) spans.push(m[1]);
  }
  return spans;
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

const bad = [];
for (const sec of SECTIONS) {
  const tgtDir = path.join(TGT, sec.tgt);
  if (!fs.existsSync(tgtDir)) continue;
  for (const tp of walk(tgtDir)) {
    const rel = path.relative(tgtDir, tp).replace(/\.md$/, '').replace(/\\/g, '/');
    const clean = renderClean(sec, rel);
    if (clean === null) continue;
    const cSpans = inlineSpans(clean);
    if (!cSpans.length) continue;
    const targetText = fs.readFileSync(tp, 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
    const tSpans = inlineSpans(targetText);
    const tSet = new Set(tSpans);
    const missing = [];
    const seen = new Set();
    for (const s of cSpans) {
      if (seen.has(s)) continue;
      if (!tSet.has(s)) { missing.push(s); seen.add(s); }
    }
    if (missing.length) bad.push({ file: path.relative(TGT, tp).replace(/\\/g, '/'), missing });
  }
}

console.log(`行内代码缺失文件: ${bad.length}`);
for (const b of bad.slice(0, 40)) {
  console.log(`\n## ${b.file}`);
  console.log('  ' + JSON.stringify(b.missing.slice(0, 8)));
}
fs.writeFileSync(path.join(__dirname, 'inlinecode-report.json'), JSON.stringify(bad, null, 2), 'utf8');
