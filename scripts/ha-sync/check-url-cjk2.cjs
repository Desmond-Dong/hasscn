// 汇总 URL 中出现的“中文化路径片段”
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
const segMap = new Map();
let lines = 0;
const files = new Set();
for (const p of walk(TGT)) {
  const text = fs.readFileSync(p, 'utf8');
  text.split('\n').forEach((l, i) => {
    for (const m of l.matchAll(RE)) {
      const u = m[1];
      if (!/[\u4e00-\u9fff]/.test(u)) continue;
      lines++;
      files.add(path.relative(TGT, p).replace(/\\/g, '/'));
      // 提取中文片段（连同相邻 ASCII 片段，便于映射）
      for (const seg of u.split(/[/?#&=]/)) {
        if (/[\u4e00-\u9fff]/.test(seg)) segMap.set(seg, (segMap.get(seg) || 0) + 1);
      }
    }
  });
}
console.log('含中文 URL 行:', lines, '文件:', files.size);
console.log('中文路径片段:');
[...segMap.entries()].sort((a, b) => b[1] - a[1]).forEach(([s, c]) => console.log(`  ${c}\t${s}`));
fs.writeFileSync(path.join(__dirname, 'url-cjk-files.json'), JSON.stringify([...files], null, 2), 'utf8');
