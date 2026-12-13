// 重建索引页：blog/index.md 最新文章表、blog/_meta.json、integrations/index.md 完整清单
const fs = require('fs');
const path = require('path');
const { parseFm } = require('./sections.cjs');

const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const BLOG = path.join(TGT, 'blog');
const INTEG = path.join(TGT, 'integrations');

// —— blog：posts 元数据 ——
const posts = JSON.parse(fs.readFileSync(path.join(__dirname, 'blog-posts.json'), 'utf8'))
  .map((p) => ({ ...p, date: String(p.date || '').slice(0, 10) }))
  .filter((p) => p.date)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

const blogIndexPath = path.join(BLOG, 'index.md');
let blogIndex = fs.readFileSync(blogIndexPath, 'utf8').replace(/\r\n/g, '\n');
const tableStart = blogIndex.indexOf('## 最新文章');
if (tableStart < 0) throw new Error('blog/index.md 缺少 最新文章 段');
const rows = posts
  .map((p) => `| ${p.date} | [${p.title}](/home-assistant/blog/${p.slug}) |`)
  .join('\n');
blogIndex = `${blogIndex.slice(0, tableStart)}## 最新文章\n\n| 日期 | 文章 |\n|------|------|\n${rows}\n`;
fs.writeFileSync(blogIndexPath, blogIndex, 'utf8');

const meta = [
  { label: '博客首页', link: '/blog/' },
  ...posts.slice(0, 10).map((p) => ({ label: p.title, link: `/blog/${p.slug}` })),
];
fs.writeFileSync(path.join(BLOG, '_meta.json'), `${JSON.stringify(meta, null, 2)}\n`, 'utf8');

// —— integrations/index.md 完整清单 ——
const entries = [];
for (const f of fs.readdirSync(INTEG)) {
  if (!f.endsWith('.md') || f === 'index.md' || f.startsWith('_')) continue;
  const { attrs } = parseFm(fs.readFileSync(path.join(INTEG, f), 'utf8'));
  const domain = attrs.ha_domain || f.replace(/\.md$/, '');
  const title = attrs.title || domain;
  if (domain.startsWith('_')) continue; // 模板文档不进清单
  entries.push({ domain, title });
}
entries.sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }));

const groups = new Map();
for (const e of entries) {
  const ch = e.title.charAt(0).toUpperCase();
  const key = /[A-Z]/.test(ch) ? ch : /[0-9]/.test(ch) ? ch : '#';
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(`- [${e.title}](/home-assistant/integrations/${e.domain}/) (\`${e.domain}\`)`);
}
const keys = [...groups.keys()].sort((a, b) => {
  const na = /[0-9]/.test(a) ? 0 : a === '#' ? 2 : 1;
  const nb = /[0-9]/.test(b) ? 0 : b === '#' ? 2 : 1;
  return na !== nb ? na - nb : a.localeCompare(b);
});
const listBody = keys.map((k) => `### ${k}\n\n${groups.get(k).join('\n')}`).join('\n\n');

const indexPath = path.join(INTEG, 'index.md');
let idx = fs.readFileSync(indexPath, 'utf8').replace(/\r\n/g, '\n');
const headMark = idx.indexOf('## 完整集成清单（按字母）');
const tailMark = idx.indexOf('## 说明');
if (headMark < 0 || tailMark < 0) throw new Error('integrations/index.md 结构变化，需人工检查');
idx = `${idx.slice(0, headMark)}## 完整集成清单（按字母）\n\n按以下格式展示：\`中文/官方名称\` + \`域名 slug\`。\n\n${listBody}\n\n${idx.slice(tailMark)}`;
fs.writeFileSync(indexPath, idx, 'utf8');

console.log(`blog 表: ${posts.length} 行；_meta.json: ${meta.length - 1} 条；集成清单: ${entries.length} 条，分组 ${keys.length} 个`);

// —— changelogs/index.md 重定向到最新 core 更新日志 ——
const cores = fs.readdirSync(path.join(TGT, 'changelogs'))
  .map((f) => (f.match(/^core-([\d.]+)\.md$/) || [])[1])
  .filter(Boolean)
  .sort((a, b) => {
    const pa = a.split('.').map(Number);
    const pb = b.split('.').map(Number);
    return (pb[0] - pa[0]) || ((pb[1] || 0) - (pa[1] || 0));
  });
if (cores.length) {
  const latest = `core-${cores[0]}`;
  const redirectPath = path.join(TGT, 'changelogs', 'index.md');
  const content = `---
title: 更新日志
description: '跳转到最新版本的 Home Assistant 更新日志。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。'
search: false
---

# 更新日志

正在跳转到最新版本的更新日志……

<script>
  document.location = '/home-assistant/changelogs/${latest}';
</script>

如未自动跳转，请前往 [Home Assistant ${cores[0]} 更新日志](/home-assistant/changelogs/${latest})。
`;
  fs.writeFileSync(redirectPath, content, 'utf8');
  console.log(`changelogs 重定向: ${latest}`);
}
