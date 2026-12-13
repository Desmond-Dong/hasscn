// 在覆盖率低的文件里，找出目标完全没有对应代码/链接的行 → 可能是真正新增内容
const fs = require('fs');
const path = require('path');
const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const rows = require('./coverage-report.json');
const TOK = /`[^`\n]+`|\]\((\/[^)]+)\)|(https?:\/\/[^\s)]+)/g;

const res = [];
for (const r of rows) {
  const t = fs.readFileSync(path.join(TGT, r.file), 'utf8');
  const toks = new Set();
  for (const m of t.matchAll(TOK)) toks.add(m[1] || m[2] || m[0]);
  const novel = r.missing.filter((l) => {
    const ms = [...l.matchAll(TOK)];
    if (!ms.length) return false;
    return ms.some((m) => !toks.has(m[1] || m[2] || m[0]));
  });
  if (novel.length) res.push({ file: r.file, cov: r.cov, count: novel.length, novel: novel.slice(0, 3) });
}
res.sort((a, b) => b.count - a.count);
console.log('含新增代码/链接内容的文件:', res.length);
for (const r of res) {
  console.log(`\n## ${r.file} cov=${r.cov} novel=${r.count}`);
  for (const n of r.novel) console.log('   ' + n.slice(0, 120));
}
fs.writeFileSync(path.join(__dirname, 'novel-lines-report.json'), JSON.stringify(res, null, 2), 'utf8');
