// 用「最后一个围栏块」为锚点，把尾部结构恢复成干净渲染（保留锚点之前的翻译）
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
  [/\[Read more about (_[^_]+_)\]/g, '[了解更多：$1]'],
  [/href="\/integrations\//g, 'href="/home-assistant/integrations/'],
];
const APPLY = process.argv.includes('--apply');
const files = process.argv.slice(2).filter((a) => a !== '--apply');
const FENCE = /^\s*```\s*$/;

for (const file of files) {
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
  const cleanLines = clean.split('\n');

  const tp = path.join(TGT, file);
  const lines = fs.readFileSync(tp, 'utf8').replace(/\r\n/g, '\n').split('\n');
  let ti = -1;
  let ci = -1;
  for (let i = lines.length - 1; i >= 0; i--) if (FENCE.test(lines[i])) { ti = i; break; }
  for (let i = cleanLines.length - 1; i >= 0; i--) if (FENCE.test(cleanLines[i])) { ci = i; break; }
  if (ti < 0 || ci < 0) { console.log(`${file}: 找不到锚点 (target ${ti}, clean ${ci})`); continue; }
  const head = lines.slice(0, ti + 1);
  const newTail = cleanLines.slice(ci + 1);
  const oldTail = lines.slice(ti + 1);
  const next = [...head, ...newTail].join('\n').replace(/\n+$/, '\n');
  console.log(`\n## ${file}: 替换尾 ${oldTail.length} 行 → ${newTail.length} 行`);
  console.log('  旧尾:', JSON.stringify(oldTail.filter((l) => l.trim()).slice(-4)));
  console.log('  新尾:', JSON.stringify(newTail.filter((l) => l.trim()).slice(-4)));
  if (APPLY) fs.writeFileSync(tp, next, 'utf8');
}
