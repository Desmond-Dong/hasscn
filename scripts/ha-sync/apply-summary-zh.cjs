// 把 summary-zh.json 的 details 标题翻译应用到现有页面（幂等）
const fs = require('fs');
const path = require('path');
const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const map = require('./summary-zh.json');

const entries = Object.entries(map).sort((a, b) => b[0].length - a[0].length);
let files = 0, hits = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.endsWith('.md')) continue;
    let text = fs.readFileSync(p, 'utf8');
    const before = text;
    for (const [en, zh] of entries) {
      const needle = `<summary>${en}</summary>`;
      if (!text.includes(needle)) continue;
      const n = text.split(needle).length - 1;
      text = text.split(needle).join(`<summary>${zh}</summary>`);
      hits += n;
    }
    if (text !== before) { fs.writeFileSync(p, text, 'utf8'); files++; }
  }
})(TGT);
console.log(`标题替换 ${hits} 处，改动文件 ${files}`);
