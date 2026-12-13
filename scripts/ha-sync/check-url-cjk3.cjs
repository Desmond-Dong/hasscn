// 精确扫描：URL 路径本体含中文（排除 URL 后紧跟的中文标点/正文）
const fs = require('fs');
const path = require('path');
const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (/\.md$/.test(e.name)) out.push(p);
  }
  return out;
}

const RE = /(?:https?:\/\/|href=['"]|\]\()([^)\s'"|]+)/g;
const PUNCT = /[。，、：；！？）」』】\u201c\u201d]/;
const files = new Map();
let lines = 0;
for (const p of walk(TGT)) {
  const rel = path.relative(TGT, p).replace(/\\/g, '/');
  const arr = fs.readFileSync(p, 'utf8').split('\n');
  arr.forEach((l, i) => {
    for (const m of l.matchAll(RE)) {
      const u = m[1].split(PUNCT)[0];
      if (!/[\u4e00-\u9fff]/.test(u)) continue;
      lines++;
      const cur = files.get(rel) || [];
      cur.push({ line: i + 1, url: u.slice(0, 120) });
      files.set(rel, cur);
    }
  });
}
console.log('真实中文 URL 行:', lines, '文件:', files.size);
for (const [f, arr] of [...files.entries()].slice(0, 40)) {
  console.log(`\n## ${f} (${arr.length})`);
  for (const a of arr.slice(0, 3)) console.log(`   ${a.line}: ${a.url}`);
}
fs.writeFileSync(path.join(__dirname, 'url-cjk-real.json'), JSON.stringify([...files.entries()], null, 2), 'utf8');
