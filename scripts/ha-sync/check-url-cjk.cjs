// 扫描 URL 中含中文（旧翻译误翻域名/路径）的链接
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

const URL_CJK = /(?:https?:\/\/|href=['"]|\]\()([^)\s'"|]*[\u4e00-\u9fff][^)\s'"|]*)/g;
let hits = 0;
for (const p of walk(TGT)) {
  const lines = fs.readFileSync(p, 'utf8').split('\n');
  lines.forEach((l, i) => {
    const ms = [...l.matchAll(URL_CJK)];
    const real = ms.filter((m) => /[\u4e00-\u9fff]/.test(m[1]) && !/^\s*$/.test(m[1]));
    if (real.length) {
      hits++;
      console.log(`${path.relative(TGT, p).replace(/\\/g, '/')}:${i + 1}: ${real.map((m) => m[0]).join(' | ').slice(0, 160)}`);
    }
  });
}
console.log('含中文 URL 行:', hits);
