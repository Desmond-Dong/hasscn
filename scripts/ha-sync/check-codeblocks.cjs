// 校验：目标文件中围栏代码块内容是否与干净渲染一致（代码不翻译，应完全一致）
const fs = require('fs');
const path = require('path');
const { SECTIONS, SRC, parseFm } = require('./sections.cjs');
const { renderLiquid } = require('./liquid.cjs');
const { normalizeFenceLang } = require('./text-normalize.cjs');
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
  out = normalizeFenceLang(out);
  if (((out.match(/^\s*```/gm) || []).length) % 2 === 1) out = `${out.replace(/\s+$/, '')}\n\`\`\``;
  return out.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+$/gm, '');
}

// 返回 [{ info, content }]，内容按行 trimEnd 后 join
function blocksOf(text) {
  const lines = text.split('\n');
  const blocks = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(\s*)```(.*)$/);
    if (!m) continue;
    const indent = m[1];
    const info = m[2].trim();
    let j = i + 1;
    while (j < lines.length && !/^\s*```\s*$/.test(lines[j])) j++;
    if (j >= lines.length) break;
    const content = lines.slice(i + 1, j).map((l) => l.trimEnd()).join('\n');
    blocks.push({ info, content, indent });
    i = j;
  }
  return blocks;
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
const dirs = new Set(SECTIONS.map((s) => s.tgt));
for (const sec of SECTIONS) {
  const tgtDir = path.join(TGT, sec.tgt);
  if (!fs.existsSync(tgtDir)) continue;
  for (const tp of walk(tgtDir)) {
    const rel = path.relative(tgtDir, tp).replace(/\.md$/, '').replace(/\\/g, '/');
    const clean = renderClean(sec, rel);
    if (clean === null) continue;
    const cb = blocksOf(clean);
    if (!cb.length) continue;
    const targetText = fs.readFileSync(tp, 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
    const tb = blocksOf(targetText);
    const key = (b) => `${b.info}\u0001${b.content}`;
    const cleanKeys = new Map();
    for (const b of cb) cleanKeys.set(key(b), (cleanKeys.get(key(b)) || 0) + 1);
    const missing = [];
    const used = new Set();
    for (const b of tb) {
      const k = key(b);
      if (used.has(k) && !cleanKeys.has(k)) continue;
      if (cleanKeys.get(k)) { cleanKeys.set(k, cleanKeys.get(k) - 1); used.add(k); }
    }
    for (const [k, c] of cleanKeys) for (let n = 0; n < c; n++) missing.push(k);
    if (missing.length) {
      bad.push({ file: path.relative(TGT, tp).replace(/\\/g, '/'), cleanCount: cb.length, targetCount: tb.length, missing: missing.map((k) => k.split('\u0001')[0] + ' :: ' + k.split('\u0001')[1].split('\n')[0].slice(0, 60)) });
    }
  }
}

console.log(`代码块不一致文件: ${bad.length}`);
for (const b of bad.slice(0, 60)) {
  console.log(`\n## ${b.file}  (clean ${b.cleanCount} / target ${b.targetCount})`);
  for (const m of b.missing.slice(0, 4)) console.log(`   缺块: ${m}`);
}
fs.writeFileSync(path.join(__dirname, 'codeblocks-report.json'), JSON.stringify(bad, null, 2), 'utf8');
