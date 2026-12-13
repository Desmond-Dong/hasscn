// 扫描站内链接（/home-assistant/...）中无法解析到文件/目录/静态资源的目标
const fs = require('fs');
const path = require('path');
const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const PUB = path.join(__dirname, '..', '..', 'docs', 'public', 'home-assistant');

function walk(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, exts));
    else if (exts.some((x) => e.name.endsWith(x))) out.push(p);
  }
  return out;
}

const mdFiles = new Set(walk(TGT, ['.md']).map((p) => path.relative(TGT, p).replace(/\\/g, '/')));
const pubFiles = new Set(walk(PUB, ['']).map((p) => path.relative(PUB, p).replace(/\\/g, '/')));
const dirs = new Set();
for (const f of mdFiles) {
  const parts = f.split('/');
  parts.pop();
  let acc = '';
  for (const p of parts) { acc = acc ? `${acc}/${p}` : p; dirs.add(acc); }
}

function resolve(p) {
  // p: /home-assistant/xxx
  let rel = p.replace(/^\/home-assistant\/?/, '').replace(/[?#].*$/, '');
  rel = rel.replace(/\/$/, '');
  if (!rel) return true; // 首页
  // 博客日期永久链接：blog/2025/01/03/release-20251/
  const blog = rel.match(/^blog\/(\d{4})\/(\d{2})\/(\d{2})\/([^/]+)$/);
  if (blog) return mdFiles.has(`blog/${blog[1]}-${blog[2]}-${blog[3]}-${blog[4]}.md`);
  if (mdFiles.has(`${rel}.md`)) return true;
  if (pubFiles.has(rel)) return true;
  if (dirs.has(rel) && mdFiles.has(`${rel}/index.md`)) return true;
  // 变量/占位符路径不作为错误
  return false;
}

const bad = new Map();
for (const f of mdFiles) {
  const text = fs.readFileSync(path.join(TGT, f), 'utf8');
  for (const m of text.matchAll(/\]\((\/home-assistant\/[^)\s]*)\)/g)) {
    if (!resolve(m[1])) {
      const arr = bad.get(m[1]) || [];
      arr.push(f);
      bad.set(m[1], arr);
    }
  }
  for (const m of text.matchAll(/^(?:\[[^\]]+\]:\s*)(\/home-assistant\/[^\s]*)$/gm)) {
    if (!resolve(m[1])) {
      const arr = bad.get(m[1]) || [];
      arr.push(f);
      bad.set(m[1], arr);
    }
  }
}

console.log('无法解析的站内链接:', bad.size);
for (const [u, files] of [...bad.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 60)) {
  console.log(`${u}  (${files.length}) e.g. ${files.slice(0, 2).join(', ')}`);
}
fs.writeFileSync(path.join(__dirname, 'unresolved-links.json'), JSON.stringify([...bad.entries()], null, 2), 'utf8');
