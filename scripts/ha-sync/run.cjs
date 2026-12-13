// HA 文档同步编排器：
//   node run.cjs [--apply]   默认 dry-run 只出报告；--apply 写入目标文件
// 逻辑：fork(source/) 为准 —— 新文件迁移、内容有变的重渲染覆盖、未变的跳过、
//       英文残留（details 标题/句子）收集进报告交给 agent 翻译。
const fs = require('fs');
const path = require('path');
const { SRC, TGT, SECTIONS, parseFm, stringifyFm } = require('./sections.cjs');
const {
  loadJson, INTEG_DIR, loadActions, loadCollections, loadSiteData,
  buildIntegrationFm, buildPageFm, buildPageCtx,
} = require('./context.cjs');
const { renderLiquid } = require('./liquid.cjs');
const { collapseGloss, spaceCjkLatin } = require('./text-normalize.cjs');
const { applyRenames, prefixRootRelative } = require('./link-rules.cjs');

const APPLY = process.argv.includes('--apply');
const FORCE = process.env.HA_FORCE === '1'; // 强制按当前渲染重写（文本级改动不改签名时使用）
const OUT_REPORT = path.join(__dirname, 'sync-report.json');

// 子代理产出的 details 标题中文映射（可选文件）
const SUMMARY_ZH = (() => {
  const p = path.join(__dirname, 'summary-zh.json');
  if (!fs.existsSync(p)) return {};
  return JSON.parse(fs.readFileSync(p, 'utf8'));
})();

// —— 渲染后修补：fork 漏翻的模板句 / details 标题 ——
const SUMMARY_MAP = {
  'Manual configuration steps': '手动配置步骤',
  'Example YAML configuration': 'YAML 配置示例',
  'YAML example': 'YAML 示例',
  'Click to see all changes!': '点击查看所有变更！',
  'I have manually disabled My Home Assistant': '我已手动禁用 My Home Assistant',
  'Templates': '模板',
  'To generate client ID and client secret': '生成客户端 ID 和客户端密钥',
  'OAuth and device authorization steps': 'OAuth 与设备授权步骤',
  'Show example YAML': '查看 YAML 示例',
  'Enable debug logging': '启用调试日志',
  'Example usage': '使用示例',
  'Prerequisites': '前提条件',
};
const BODY_PATCHES = [
  [/^(\s*)- Search for \*\*(.+?)\*\* and select it\./gm, '$1- 搜索 **$2** 并选择它。'],
  [/Follow the instructions on screen to complete the setup\./g, '按照屏幕上的说明完成设置。'],
  [/\[Read more about (_[^_]+_)\]\(/g, '[了解更多：$1]('],
  [/href="\/integrations\//g, 'href="/home-assistant/integrations/'],
  // 上游删页/搬家后的站内链接重定向（与 fix-dead-links.cjs 的 REPOINTS 保持一致）
  [/\/home-assistant\/docs\/configuration\/customizing-devices/g, '/home-assistant/docs/configuration/customizing-entities'],
  [/\/home-assistant\/docs\/(?:configuration|automation)\/templating/g, '/home-assistant/docs/templating'],
  [/\/home-assistant\/integrations\/telegram(?![\w-])/g, '/home-assistant/integrations/telegram_bot'],
  [/\/home-assistant\/integrations\/automation(?![\w-])/g, '/home-assistant/docs/automation'],
  // 上游遗留的行内三重反引号（media_extractor）
  [/^```config\/media_extractor\/cookies\.txt```$/gm, '`config/media_extractor/cookies.txt`'],
  // fork 中的乱码字符
  [/地理位\uFFFD置/g, '地理位置'],
  [/角\uFFFD度/g, '角度'],
  [/服\uFFFD务/g, '服务'],
];
// 徽章 alt、代码块不算英文残留
const BADGE_RE = /^\s*-?\s*\[!\[|^https?:\/\//;
const WORDS_EN = (s) => (s.match(/[A-Za-z]+/g) || []).length;

function patchRendered(body, flags) {
  let out = body.replace(/\{\{current_version\}\}/g, CURRENT_VERSION);
  out = out.replace(/<summary>([^<]+)<\/summary>/g, (m, t) => {
    const mapped = SUMMARY_MAP[t.trim()] || SUMMARY_ZH[t.trim()];
    if (mapped) return `<summary>${mapped}</summary>`;
    if (!/[\u4e00-\u9fff]/.test(t) && WORDS_EN(t) >= 3) flags.push(`summary-en:${t.trim()}`);
    return m;
  });
  for (const [re, to] of BODY_PATCHES) out = out.replace(re, to);
  // 术语标签 + 中文括注重复（“设备（设备）”）时合并
  out = collapseGloss(out);
  out = spaceCjkLatin(out);
  // 上游改名后的站内路由（与 link-rules.cjs 共用规则）
  out = applyRenames(out);
  // 上游以站点根开头的相对资源/页面链接补 /home-assistant 前缀
  out = prefixRootRelative(out, TGT, path.join(__dirname, '..', '..', 'docs', 'public', 'home-assistant'));
  // 上游偶发未闭合围栏（如 omnilogic 文末 debug 配置），补齐收尾
  if (((out.match(/^\s*```/gm) || []).length) % 2 === 1) out = `${out.replace(/\s+$/, '')}\n\`\`\``;
  return out;
}

// 结构签名（判断上游内容是否变化；措辞差异忽略）
// 链接部分只统计“能解析到实际页面”的站内链接：上游删页后被剥离的死链
// 不影响签名，避免每次 APPLY 都重写同一批文件。
function resolveInternal(p) {
  let rel = p.replace(/^\/home-assistant\/?/, '').replace(/[?#].*$/, '').replace(/\/$/, '');
  if (!rel) return true;
  const blog = rel.match(/^blog\/(\d{4})\/(\d{2})\/(\d{2})\/([^/]+)$/);
  if (blog) return fs.existsSync(path.join(TGT, 'blog', `${blog[1]}-${blog[2]}-${blog[3]}-${blog[4]}.md`));
  return fs.existsSync(path.join(TGT, `${rel}.md`)) || fs.existsSync(path.join(TGT, rel, 'index.md'));
}

function signatureParts(fm, body) {
  const headings = (body.match(/^#{1,6} /gm) || []).length;
  const codeBlocks = (body.match(/```/g) || []).length;
  const images = (body.match(/!\[[^\]]*\]\(([^)]+)\)/g) || []).sort().join('|');
  const tables = (body.match(/^\|.+\|$/gm) || []).length;
  const linkSrc = body.replace(/https:\/\/www\.home-assistant\.io(?=\/)/g, '/home-assistant');
  const links = [...new Set((linkSrc.match(/\]\((\/[^)[^)]*)\)/g) || []).map((m) => m.slice(2, -1)))]
    .filter((p) => resolveInternal(p))
    .sort()
    .join('|');
  const fmKeys = ['title', 'ha_release', 'ha_iot_class', 'ha_platforms', 'ha_integration_type',
    'ha_quality_scale', 'ha_domain'];
  const fmSig = fmKeys.map((k) => `${k}=${JSON.stringify(fm[k] ?? '')}`).join('&');
  return { headings, codeBlocks, images, tables, links, fmSig };
}
function signature(fm, body) {
  const p = signatureParts(fm, body);
  return `${p.headings}|${p.codeBlocks}|${p.tables}|${p.images}|${p.links}|${p.fmSig}`;
}

const CJK = /[\u4e00-\u9fff]/;
function bodyIsChinese(body) {
  return CJK.test(body.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, ''));
}
function collectEnglishLines(body, bag) {
  const noCode = body.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  for (const line of noCode.split('\n')) {
    let t = line.trim();
    if (!t || BADGE_RE.test(t)) continue;
    t = t.replace(/^[->*+]\s+/, ''); // 列表/引用标记
    if (!t) continue;
    if (/^\[[^\]]+\]:\s*\S+/.test(t)) continue; // 链接引用定义
    if (/^\[[^\]]+\]\([^)]*\)/.test(t) && !/\]\([^)]*\)\S/.test(t)) continue; // 纯链接行
    if (/^<summary>/.test(t)) continue; // 单独统计（summary-en）
    if (/^<\w|^<\//.test(t)) continue; // HTML 行
    if (CJK.test(t) || WORDS_EN(t) < 6) continue;
    bag.add(t.length > 90 ? `${t.slice(0, 90)}…` : t);
  }
}

function walk(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, exts, out);
    else if (exts.some((x) => e.name.endsWith(x))) out.push(p);
  }
  return out;
}

// —— 主流程 ——
const siteActions = loadActions();
const siteData = loadSiteData();
// 当前版本（供 fork 的 site.current_*_version 全局变量使用；取最新 core 更新日志）
const CORE_VERSIONS = fs.readdirSync(path.join(SRC, 'changelogs'))
  .map((f) => (f.match(/^core-(\d{4}\.\d+)\.markdown$/) || [])[1])
  .filter(Boolean)
  .sort((a, b) => {
    const [ya, ma] = a.split('.').map(Number);
    const [yb, mb] = b.split('.').map(Number);
    return yb - ya || mb - ma;
  });
const CURRENT_VERSION = CORE_VERSIONS.length ? `${CORE_VERSIONS[0]}.0` : '2026.12.0';
const siteCtx = {
  actions: siteActions,
  ...loadCollections(),
  data: { glossary: siteData.glossary },
  integrations: siteData.integrations,
  current_major_version: CURRENT_VERSION.split('.')[0],
  current_minor_version: CURRENT_VERSION.split('.')[1],
  current_patch_version: CURRENT_VERSION.split('.')[2],
};
const report = { apply: APPLY, sections: {}, flagged: [] };
const summaryEnFiles = new Map(); // out -> Set(titles)
const englishLines = new Map(); // out -> Set(lines)
const blogPosts = [];

for (const sec of SECTIONS) {
  const srcDirs = [sec.src, ...(sec.also || [])].map((d) => path.join(SRC, d));
  const tgtDir = path.join(TGT, sec.tgt);
  const srcFiles = [];
  for (const sd of srcDirs) {
    for (const sf of walk(sd, ['.markdown', '.md'])) srcFiles.push({ sf, srcDir: sd });
  }
  const skipBases = new Set((sec.skip || []).map((s) => s.replace(/\\/g, '/')));
  const stats = { total: srcFiles.length, added: 0, updated: 0, unchanged: 0, english: 0, flagged: 0, removed: 0 };

  const tgtFiles = walk(tgtDir, ['.md', '.mdx']);
  const tgtBase = new Set(tgtFiles.map((f) => path.relative(tgtDir, f).replace(/\.(md|mdx)$/, '').replace(/\\/g, '/')));

  for (const { sf, srcDir } of srcFiles) {
    const rel = path.relative(srcDir, sf);
    const base = rel.replace(/\.(markdown|md)$/, '').replace(/\\/g, '/');
    if (skipBases.has(base)) continue;
    const outPath = path.join(tgtDir, `${base}.md`);
    const raw = fs.readFileSync(sf, 'utf8');
    const { attrs, body: forkBody } = parseFm(raw);

    let fm;
    if (sec.kind === 'integration') {
      const domainGuess = attrs.ha_domain || base;
      const json = loadJson(path.join(INTEG_DIR, `${domainGuess}.json`));
      let prevTitle;
      if (fs.existsSync(outPath)) prevTitle = parseFm(fs.readFileSync(outPath, 'utf8')).attrs.title;
      fm = buildIntegrationFm(attrs, json, prevTitle);
    } else {
      fm = buildPageFm(attrs, sec.kind);
      if (!fm.title) {
        const prev = fs.existsSync(outPath) ? parseFm(fs.readFileSync(outPath, 'utf8')).attrs.title : null;
        fm.title = prev || base;
      }
    }
    if (sec.kind === 'post') blogPosts.push({ slug: base, title: spaceCjkLatin(fm.title), date: attrs.date || '' });

    const flags = [];
    let body = renderLiquid(forkBody, { ...buildPageCtx(fm), site: siteCtx }, flags);
    body = patchRendered(body, flags);
    body = body.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/[ \t]+$/gm, '').trim();
    // leftover 统计要排除代码围栏/行内代码内的 Jinja 示例
    body.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`\n]*`/g, ' ').replace(/\{%-?[\s\S]*?-?%\}/g, (m) => {
      flags.push(`leftover:${m.slice(0, 30)}`);
      return '';
    });
    fm.title = spaceCjkLatin(String(fm.title || ''));
    if (!/^#\s/m.test(body) && fm.title) body = `# ${fm.title}\n\n${body}`;

    if (attrs.description) {
      fm.description = String(attrs.description).trim() + (sec.suffix || '');
    } else if (!fm.description) {
      const firstPara = body.split(/\n\n/).find((p) => !p.startsWith('#') && p.length > 20);
      fm.description = firstPara ? firstPara.replace(/\n/g, ' ').slice(0, 120) + (sec.suffix || '') : '';
    }
    // 标题/描述也要做中英文之间的空格归一
    fm.description = spaceCjkLatin(String(fm.description || ''));

    // 官方 Rspress：home-assistant 分区整体排除出内置搜索索引
    // （frontmatter search: false；pageType: home 的页面本就被排除，无需重复设置）
    if (fm.pageType !== 'home') fm.search = false;

    const isEnglish = !bodyIsChinese(body);
    if (isEnglish) stats.english++;

    const exists = fs.existsSync(outPath);
    let action = 'added';
    let oldParsed = null;
    let oldBody = null;
    if (exists) {
      const old = fs.readFileSync(outPath, 'utf8');
      oldParsed = parseFm(old);
      oldBody = old.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
      action = !FORCE && signature(oldParsed.attrs, oldBody) === signature(fm, body) ? 'unchanged' : 'updated';
    }
    stats[action === 'added' ? 'added' : action === 'updated' ? 'updated' : 'unchanged']++;
    if (action !== 'unchanged' && process.env.HA_VERBOSE) {
      console.log(`${action}: ${path.relative(TGT, outPath).replace(/\\/g, '/')}`);
    }
    if (action === 'updated' && process.env.HA_DIAG) {
      const a = signatureParts(oldParsed.attrs, oldBody);
      const b = signatureParts(fm, body);
      const diffs = [];
      for (const k of ['headings', 'codeBlocks', 'tables', 'images', 'links', 'fmSig']) {
        if (a[k] !== b[k]) diffs.push(k);
      }
      console.log(`updated: ${path.relative(TGT, outPath).replace(/\\/g, '/')} :: ${diffs.join(',')}`);
      if (process.env.HA_DIAG2) {
        for (const k of diffs) console.log(`   ${k}: old=${String(a[k]).slice(0, 160)} | new=${String(b[k]).slice(0, 160)}`);
      }
    }

    const fileFlags = [...new Set(flags)];
    const sumEn = fileFlags.filter((f) => f.startsWith('summary-en:')).map((f) => f.slice(11));
    if (sumEn.length) summaryEnFiles.set(path.relative(TGT, outPath).replace(/\\/g, '/'), sumEn);
    if (!isEnglish) {
      const bag = new Set();
      collectEnglishLines(body, bag);
      if (bag.size) englishLines.set(path.relative(TGT, outPath).replace(/\\/g, '/'), [...bag]);
    }
    if (fileFlags.length) stats.flagged++;
    if (fileFlags.length) {
      report.flagged.push({
        out: path.relative(TGT, outPath).replace(/\\/g, '/'),
        src: path.relative(SRC, sf).replace(/\\/g, '/'),
        english: isEnglish,
        flags: fileFlags,
        section: sec.tgt,
      });
    }

    if (APPLY && action !== 'unchanged') {
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, `${stringifyFm(fm)}\n\n${body}\n`, 'utf8');
    }
    tgtBase.delete(base);
  }

  stats.removedList = [...tgtBase];
  stats.removed = stats.removedList.length;
  report.sections[sec.tgt] = stats;
}

report.summaryEnglishTitles = [...summaryEnFiles].map(([out, titles]) => ({ out, titles }));
report.englishLines = [...englishLines].map(([out, lines]) => ({ out, lines: lines.slice(0, 5) }));
fs.writeFileSync(OUT_REPORT, JSON.stringify(report, null, 1));
if (APPLY) {
  fs.writeFileSync(path.join(__dirname, 'blog-posts.json'), JSON.stringify(blogPosts, null, 1));
}

console.log(`模式: ${APPLY ? 'APPLY（写入）' : 'DRY-RUN（仅报告）'}`);
for (const [s, v] of Object.entries(report.sections)) {
  console.log(`[${s}] 源:${v.total} 新增:${v.added} 更新:${v.updated} 未变:${v.unchanged} 英文正文:${v.english} 有flag:${v.flagged} 上游已删:${v.removed}`);
}
console.log(`\n英文 details 标题: ${summaryEnFiles.size} 个文件；英文句子残留: ${englishLines.size} 个文件；flag 合计: ${report.flagged.length}`);
console.log(`报告: ${OUT_REPORT}`);

// APPLY 后自动做一次死链修复与校验（依赖刚写出的 sync-report.json 的 removedList）
if (APPLY) {
  const { execFileSync } = require('child_process');
  // 补齐 home-assistant 分区所有页面（含手写落地页）的官方 search: false
  execFileSync(process.execPath, [path.join(__dirname, 'apply-search-false.cjs')], { stdio: 'inherit' });
  execFileSync(process.execPath, [path.join(__dirname, 'fix-dead-links.cjs')], { stdio: 'inherit' });
  execFileSync(process.execPath, [path.join(__dirname, 'check-unresolved-links.cjs')], { stdio: 'inherit' });
  execFileSync(process.execPath, [path.join(__dirname, 'fix-external-links.cjs')], { stdio: 'inherit' });
  execFileSync(process.execPath, [path.join(__dirname, 'dead-links.cjs')], { stdio: 'inherit' });
}
