// 合并子代理产出的 details 标题翻译，生成 run.cjs 使用的 summary-zh.json
const fs = require('fs');
const path = require('path');

const merged = {};
for (const f of ['titles-zh-1.json', 'titles-zh-2.json', 'titles-zh-3.json', 'titles-zh-4.json']) {
  const p = path.join(__dirname, f);
  if (!fs.existsSync(p)) continue;
  const data = JSON.parse(fs.readFileSync(p, 'utf8'));
  for (const [en, zh] of Object.entries(data)) {
    if (typeof zh !== 'string' || !zh.trim()) continue;
    merged[en.trim()] = zh.trim();
  }
}
const out = path.join(__dirname, 'summary-zh.json');
fs.writeFileSync(out, `${JSON.stringify(merged, null, 1)}\n`, 'utf8');
console.log(`合并 ${Object.keys(merged).length} 条标题 → ${out}`);
