// 诊断：目标文件与干净渲染的 headings/links/codeBlocks 差异明细
const fs = require('fs');
const path = require('path');
const { SECTIONS, SRC, parseFm } = require('./sections.cjs');
const { renderLiquid } = require('./liquid.cjs');
const { loadJson, INTEG_DIR, loadActions, loadSiteData, buildIntegrationFm, buildPageFm, buildPageCtx } = require('./context.cjs');

const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const siteData = loadSiteData();
const siteCtx = { actions: loadActions(), data: { glossary: siteData.glossary }, integrations: siteData.integrations };
const CORE_VERSIONS = fs.readdirSync(path.join(SRC, 'changelogs'))
  .map((f) => (f.match(/^core-(\d{4}\.\d+)\.markdown$/) || [])[1])
  .filter(Boolean)
  .sort((a, b) => {
    const [ya, ma] = a.split('.').map(Number);
    const [yb, mb] = b.split('.').map(Number);
    return yb - ya || mb - ma;
  });
const CURRENT_VERSION = CORE_VERSIONS.length ? `${CORE_VERSIONS[0]}.0` : '2026.12.0';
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

function renderClean(file) {
  const secTgt = file.split('/')[0];
  const sec = SECTIONS.find((s) => s.tgt === secTgt);
  const rel = file.split('/').slice(1).join('/').replace(/\.md$/, '');
  const srcPath = ['.markdown', '.md'].map((e) => path.join(SRC, sec.src, `${rel}${e}`)).find((p) => fs.existsSync(p));
  const { attrs, body } = parseFm(fs.readFileSync(srcPath, 'utf8'));
  let fm;
  if (sec.kind === 'integration') fm = buildIntegrationFm(attrs, loadJson(path.join(INTEG_DIR, `${attrs.ha_domain || rel}.json`)), attrs.title);
  else { fm = buildPageFm(attrs, sec.kind); if (!fm.title) fm.title = attrs.title || rel; }
  let out = renderLiquid(body, { ...buildPageCtx(fm), site: siteCtx }, []);
  for (const [re, to] of BODY_PATCHES) out = out.replace(re, to);
  if (((out.match(/^\s*```/gm) || []).length) % 2 === 1) out = `${out.replace(/\s+$/, '')}\n\`\`\``;
  out = out.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+$/gm, '').trim();
  return out;
}

const files = process.argv.slice(2);
for (const file of files) {
  const p = path.join(TGT, file);
  const old = fs.readFileSync(p, 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  const clean = renderClean(file);
  const h = (s) => (s.match(/^#{1,6} .*$/gm) || []);
  const l = (s) => (s.match(/\]\((\/[^)[^)]*)\)/g) || []).sort();
  const oldH = h(old), newH = h(clean);
  const oldL = l(old), newL = l(clean);
  const missingH = newH.filter((x) => !oldH.includes(x));
  const extraH = oldH.filter((x) => !newH.includes(x));
  const missingL = newL.filter((x) => !oldL.includes(x));
  const extraL = oldL.filter((x) => !newL.includes(x));
  console.log(`\n## ${file}`);
  if (missingH.length) console.log('  缺标题:', JSON.stringify(missingH));
  if (extraH.length) console.log('  多标题:', JSON.stringify(extraH));
  if (missingL.length) console.log('  缺链接:', JSON.stringify(missingL.slice(0, 6)));
  if (extraL.length) console.log('  多链接:', JSON.stringify(extraL.slice(0, 6)));
}
