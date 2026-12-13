// 扫描 U+FFFD 损坏字节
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

let total = 0;
for (const p of walk(TGT)) {
  const t = fs.readFileSync(p, 'utf8');
  if (!t.includes('\uFFFD')) continue;
  const lines = t.split('\n');
  lines.forEach((l, i) => {
    if (l.includes('\uFFFD')) {
      total++;
      const idx = l.indexOf('\uFFFD');
      console.log(`${path.relative(TGT, p).replace(/\\/g, '/')}:${i + 1}: …${l.slice(Math.max(0, idx - 30), idx + 30)}…`);
    }
  });
}
console.log('U+FFFD 行数:', total);
