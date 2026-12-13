// 以 fork 为准整篇刷新「内容陈旧/URL 中文化」的页面
// 保留目标文件里已翻译的 <summary> 文本（按出现顺序对齐）
const fs = require('fs');
const path = require('path');
const { SECTIONS, SRC, parseFm, stringifyFm } = require('./sections.cjs');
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

const cov = new Map(require('./coverage-report.json').map((r) => [r.file, r.cov]));
const urlFiles = require('./url-cjk-real.json').map(([f]) => f);
const stale = new Set([...cov.keys(), ...urlFiles]);

const SUFFIX = { page: ' 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。', post: ' 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。' };

function summaryTexts(body) {
  return [...body.matchAll(/<summary>([^<]*)<\/summary>/g)].map((m) => m[1]);
}

const stats = { total: stale.size, written: 0, preservedSummaries: 0, missing: [] };
for (const file of [...stale].sort()) {
  const secTgt = file.split('/')[0];
  const sec = SECTIONS.find((s) => s.tgt === secTgt);
  if (!sec) { stats.missing.push(`${file} (无分区)`); continue; }
  const rel = file.split('/').slice(1).join('/').replace(/\.md$/, '');
  const srcPath = ['.markdown', '.md'].map((e) => path.join(SRC, sec.src, `${rel}${e}`)).find((p) => fs.existsSync(p));
  if (!srcPath) { stats.missing.push(`${file} (无源文件)`); continue; }

  const tp = path.join(TGT, file);
  const prev = fs.existsSync(tp) ? parseFm(fs.readFileSync(tp, 'utf8')) : { attrs: {}, body: '' };

  const { attrs, body: forkBody } = parseFm(fs.readFileSync(srcPath, 'utf8'));
  let fm;
  if (sec.kind === 'integration') {
    fm = buildIntegrationFm(attrs, loadJson(path.join(INTEG_DIR, `${attrs.ha_domain || rel}.json`)), prev.attrs.title);
  } else {
    fm = buildPageFm(attrs, sec.kind);
    fm.title = prev.attrs.title || fm.title || attrs.title || rel;
  }

  const flags = [];
  let body = renderLiquid(forkBody, { ...buildPageCtx(fm), site: siteCtx }, flags);
  body = body.replace(/\{\{current_version\}\}/g, CURRENT_VERSION);
  for (const [re, to] of BODY_PATCHES) body = body.replace(re, to);
  if (((body.match(/^\s*```/gm) || []).length) % 2 === 1) body = `${body.replace(/\s+$/, '')}\n\`\`\``;
  body = body.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+$/gm, '').trim();
  if (!/^#\s/m.test(body) && fm.title) body = `# ${fm.title}\n\n${body}`;

  // description：优先沿用旧描述（已是中文）
  if (prev.attrs.description && /[\u4e00-\u9fff]/.test(String(prev.attrs.description))) {
    fm.description = prev.attrs.description;
  } else if (attrs.description) {
    fm.description = String(attrs.description).trim() + (SUFFIX[sec.kind === 'post' ? 'post' : 'page']);
  } else {
    const firstPara = body.split(/\n\n/).find((p) => !p.startsWith('#') && p.length > 20);
    fm.description = firstPara ? firstPara.replace(/\n/g, ' ').slice(0, 120) + SUFFIX[sec.kind === 'post' ? 'post' : 'page'] : '';
  }

  // 保留旧译文 summary（数量对齐时按序替换）
  const oldS = summaryTexts(prev.body || '');
  const newS = summaryTexts(body);
  if (oldS.length === newS.length) {
    let k = 0;
    body = body.replace(/<summary>([^<]*)<\/summary>/g, (m, t) => {
      const o = oldS[k++];
      if (/[\u4e00-\u9fff]/.test(o) && o !== t) { stats.preservedSummaries++; return `<summary>${o}</summary>`; }
      return m;
    });
  }

  stats.written++;
  if (!process.env.HA_QUIET) console.log(`${APPLY ? '写入' : '预览'}: ${file}`);
  if (APPLY) {
    fs.mkdirSync(path.dirname(tp), { recursive: true });
    fs.writeFileSync(tp, `${stringifyFm(fm)}\n\n${body}\n`, 'utf8');
  }
}

console.log(`\n模式 ${APPLY ? 'APPLY' : 'REPORT'}：处理 ${stats.written}/${stats.total}；保留 summary ${stats.preservedSummaries}；缺源 ${stats.missing.length}`);
stats.missing.forEach((m) => console.log('  ', m));
