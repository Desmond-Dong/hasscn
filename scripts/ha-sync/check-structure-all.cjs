// 全站结构校验（围栏、<details>、admonition）
const fs = require('fs');
const path = require('path');
const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '.git') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (/\.md$/.test(e.name)) out.push(p);
  }
  return out;
}

const bad = [];
for (const p of walk(TGT)) {
  const rel = path.relative(TGT, p).replace(/\\/g, '/');
  const lines = fs.readFileSync(p, 'utf8').split('\n');
  let fence = 0, det = 0, admon = 0, inFence = false;
  const issues = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^\s*```/.test(l)) { fence++; inFence = !inFence; continue; }
    if (inFence) continue;
    if (/<details[\s>]/.test(l)) det++;
    if (/<\/details>/.test(l)) { det--; if (det < 0) { issues.push(`行${i + 1} </details> 多余`); det = 0; } }
    const open = l.match(/^\s*:::\s*([a-z][a-z-]*)\s*(.*)$/);
    const close = /^:::\s*$/.test(l);
    if (open) admon++;
    else if (close) { admon--; if (admon < 0) { issues.push(`行${i + 1} ::: 多余`); admon = 0; } }
  }
  if (fence % 2) issues.push(`围栏未闭合(${fence})`);
  if (det > 0) issues.push(`<details> 未闭合(${det})`);
  if (admon > 0) issues.push(`admonition 未闭合(${admon})`);
  if (issues.length) bad.push(`${rel}: ${issues.join('; ')}`);
}

console.log(`扫描 ${walk(TGT).length} 文件；结构问题: ${bad.length}`);
console.log(bad.slice(0, 40).join('\n'));
