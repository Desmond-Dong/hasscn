// 为 home-assistant 分区所有页面补齐官方 frontmatter `search: false`，
// 把该分区整体排除出 Rspress 内置搜索索引。
//
// 说明：
// - 官方文档 https://rspress.rs/api/config/config-frontmatter.md#search
// - 仅影响内置搜索；pageType: home 的页面本就被排除，无需设置
// - 幂等：已有 search 键或没有 frontmatter 的文件会跳过
const fs = require('fs');
const path = require('path');

const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

let changed = 0;
for (const file of walk(TGT)) {
  const text = fs.readFileSync(file, 'utf8');
  const m = text.match(/^---(\r?\n)([\s\S]*?)\r?\n---(\r?\n|$)/);
  if (!m) continue;
  const eol = m[1].includes('\r') ? '\r\n' : '\n';
  const fm = m[2];
  if (/^pageType:\s*home\s*$/m.test(fm)) continue;
  if (/^search:\s*\S+/m.test(fm)) continue;

  const newFm = `${fm.replace(/\s*$/, '')}${eol}search: false`;
  const out = `---${eol}${newFm}${eol}---${m[3]}${text.slice(m[0].length)}`;
  fs.writeFileSync(file, out, 'utf8');
  changed++;
}

console.log(`frontmatter search:false 补齐: ${changed} 个文件`);
