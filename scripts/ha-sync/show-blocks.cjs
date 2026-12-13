// 打印指定文件的干净渲染中每个围栏块及其上下文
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
];

const file = process.argv[2];
const secTgt = file.split('/')[0];
const sec = SECTIONS.find((s) => s.tgt === secTgt);
const rel = file.split('/').slice(1).join('/').replace(/\.md$/, '');
const srcPath = ['.markdown', '.md'].map((e) => path.join(SRC, sec.src, `${rel}${e}`)).find((p) => fs.existsSync(p));
const { attrs, body } = parseFm(fs.readFileSync(srcPath, 'utf8'));
let fm;
if (sec.kind === 'integration') fm = buildIntegrationFm(attrs, loadJson(path.join(INTEG_DIR, `${attrs.ha_domain || rel}.json`)), attrs.title);
else { fm = buildPageFm(attrs, sec.kind); if (!fm.title) fm.title = attrs.title || rel; }
let clean = renderLiquid(body, { ...buildPageCtx(fm), site: siteCtx }, []);
for (const [re, to] of BODY_PATCHES) clean = clean.replace(re, to);
clean = clean.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+$/gm, '').trim();
const lines = clean.split('\n');

console.log(`### ${file} clean 行数 ${lines.length}`);
for (let i = 0; i < lines.length; i++) {
  if (!/^\s*```/.test(lines[i])) continue;
  let j = i + 1;
  while (j < lines.length && !/^\s*```\s*$/.test(lines[j])) j++;
  console.log(`--- 块 ${i + 1}-${j + 1}`);
  console.log(lines.slice(Math.max(0, i - 3), i + 3).map((l, k) => `${Math.max(0, i - 3) + k + 1}: ${l}`).join('\n'));
  console.log('  ...');
  console.log(lines.slice(Math.max(0, j - 2), Math.min(lines.length, j + 3)).map((l, k) => `${Math.max(0, j - 2) + k + 1}: ${l}`).join('\n'));
  i = j;
}
