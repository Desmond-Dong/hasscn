// 修复未迁移路由的站内链接：
// 1) 已知改名/新家的页面 → 改指向本站在用路由
// 2) 已删集成/动作等参考页 → 剥离链接保留文字
// 3) 其余未迁移页面（营销页、产品页、旧博客、分类页、开发者文档等）
//    → 改成 https://www.home-assistant.io 的绝对链接（上游负责跳转）
const fs = require('fs');
const path = require('path');
const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const unresolved = require('./unresolved-links.json');
const { RENAMES, COMPONENTS_RE } = require('./link-rules.cjs');

// 已知改名 / 新家（站内）在 link-rules.cjs 中维护

// 本站保留的对外部站点的规则（未迁移的内容）
const EXTERNAL_PREFIXES = [
  'join-chat', 'newsletter/', 'suggest-community-highlight', 'voice-pe', 'green', 'yellow',
  'skyconnect', 'connectzbt1', 'home-energy-management', 'connect/', 'demo', 'conference',
  'state-of-the-open-home', 'security', 'privacy', 'tos', 'energy', 'blue', 'community',
  'get-blueprints', 'latest-release-notes', 'ecosystem/', 'ios', 'code_of_conduct', 'matter-june-22',
  'skyconnect-interest', 'join-dashboard-group', 'products', 'blog/', 'integrations/category/',
  'lovelace', 'addons/', 'developers/', 'installation/', 'topics/', '2024/', 'link/',
];

// 已删参考页（集成/动作/条件/触发器/模板函数）→ 剥离链接保留文字
const STRIP_SECTIONS = ['integrations', 'actions', 'conditions', 'triggers', 'template-functions',
  'building-blocks', 'connectivity', 'components', 'hassio/'];

function classify(p) {
  const bare = p.replace(/^\/home-assistant/, '');
  for (const rule of RENAMES) {
    if (p.match(rule.re)) return { kind: 'internal', to: p.replace(rule.re, rule.to) };
  }
  if (p.match(COMPONENTS_RE)) return { kind: 'internal', to: p.replace(COMPONENTS_RE, '/home-assistant/integrations/$1') };
  for (const pre of EXTERNAL_PREFIXES) {
    if (new RegExp(`^/${pre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(bare)) return { kind: 'external', to: `https://www.home-assistant.io${bare}` };
  }
  for (const pre of STRIP_SECTIONS) {
    if (!bare.startsWith(`/${pre}`)) continue;
    // 分区落地页本身不算“已删参考页”
    const isHub = /^\/(integrations|actions|conditions|triggers|template-functions|building-blocks|connectivity)\/?$/.test(bare);
    if (!isHub) return { kind: 'strip' };
  }
  // 默认外链
  return { kind: 'external', to: `https://www.home-assistant.io${bare}` };
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const ops = [];
for (const [p] of unresolved) {
  const c = classify(p);
  if (c.kind === 'internal') ops.push({ from: p, to: c.to, kind: 'internal' });
  else if (c.kind === 'strip') ops.push({ from: p, kind: 'strip' });
  else ops.push({ from: p, to: c.to, kind: 'external' });
}

let files = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const fp = path.join(dir, e.name);
    if (e.isDirectory()) { walk(fp); continue; }
    if (!e.name.endsWith('.md')) continue;
    let text = fs.readFileSync(fp, 'utf8');
    const before = text;
    for (const op of ops) {
      const src = esc(op.from);
      if (op.kind === 'strip') {
        // [文字](/path) → 文字（保留链接文字，去掉链接）
        text = text.replace(new RegExp(`\\[([^\\]\\n]+)\\]\\(${src}\\)`, 'g'), '$1');
        // [ref]: /path 整行删除（引用定义失去目标）
        text = text.replace(new RegExp(`^\\[[^\\]]+\\]:\\s*${src}\\s*$\\n?`, 'gm'), '');
      } else {
        text = text.replace(new RegExp(`\\]\\(${src}\\)`, 'g'), `](${op.to})`);
        text = text.replace(new RegExp(`^(\\[[^\\]]+\\]:\\s*)${src}$`, 'gm'), `$1${op.to}`);
        // 带锚点/查询的变体
        text = text.replace(new RegExp(`\\]\\(${src}([?#][^)]*)\\)`, 'g'), (m, tail) => `](${op.to}${tail})`);
      }
    }
    if (text !== before) { fs.writeFileSync(fp, text, 'utf8'); files++; }
  }
})(TGT);

const byKind = { internal: 0, strip: 0, external: 0 };
for (const o of ops) byKind[o.kind]++;
console.log(`规则: 站内改写 ${byKind.internal}，剥离 ${byKind.strip}，外链 ${byKind.external}；改动文件 ${files}`);
