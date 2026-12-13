// 按 sync-report 的 removedList 删除上游已删页面；保留本站自建 index 落地页
const fs = require('fs');
const path = require('path');
const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const report = require('./sync-report.json');

// docs 分区中仍存活 section 的自建落地页（fork 对应 section 仍存在）
const KEEP_DOCS_INDEX = new Set([
  'index', 'authentication/index', 'automation/index', 'blueprint/index',
  'configuration/index', 'energy/index', 'frontend/index', 'organizing/index',
  'scene/index', 'scripts/index', 'tools/index', 'z-wave/index',
]);

const deleted = new Set();
for (const [sec, v] of Object.entries(report.sections)) {
  for (const rel of v.removedList || []) {
    if (sec === 'docs' ? KEEP_DOCS_INDEX.has(rel) : rel === 'index') continue;
    const file = path.join(TGT, sec, `${rel}.md`);
    if (fs.existsSync(file)) {
      fs.rmSync(file);
      deleted.add(`${sec}/${rel}`);
    } else {
      console.log('跳过(不存在):', `${sec}/${rel}`);
    }
  }
}

// 自底向上删除空目录
let removedDirs = 0;
(function cleanDirs(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) cleanDirs(path.join(dir, e.name));
  }
  const keep = path.basename(dir) === 'home-assistant';
  if (!keep && fs.readdirSync(dir).length === 0) { fs.rmdirSync(dir); removedDirs++; }
})(TGT);

// 清理 _meta.json 中指向已删文件的条目（纯按文件存在性判断）
const metaFixed = [];
(function cleanMeta(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { cleanMeta(p); continue; }
    if (e.name !== '_meta.json') continue;
    const before = fs.readFileSync(p, 'utf8');
    let data;
    try { data = JSON.parse(before); } catch { console.log('meta 解析失败:', p); continue; }
    const resolveLink = (link) => {
      // 去掉站点前缀，尾斜杠视为目录落地页
      const rel = link.replace(/^\//, '').replace(/^home-assistant\//, '').replace(/\/+$/, '');
      if (link.endsWith('/')) return { file: path.join(TGT, rel, 'index.md'), rel };
      return { file: path.join(TGT, `${rel}.md`), rel };
    };
    const prune = (items) => items.filter((it) => {
      if (typeof it === 'string') return true;
      if (it.link && /^\/[a-z]/.test(it.link)) {
        const { file } = resolveLink(it.link);
        if (!fs.existsSync(file)) return false;
      }
      if (Array.isArray(it.items)) it.items = prune(it.items);
      return true;
    });
    const pruned = prune(data);
    if (pruned.length !== data.length) {
      fs.writeFileSync(p, `${JSON.stringify(pruned, null, 2)}\n`, 'utf8');
      metaFixed.push(`${path.relative(TGT, p)}: ${data.length} -> ${pruned.length}`);
    }
  }
})(TGT);

console.log(`删除文件: ${deleted.size}`);
console.log([...deleted].map((d) => `  - ${d}`).join('\n'));
console.log(`删除空目录: ${removedDirs}`);
console.log(`_meta.json 清理:\n${metaFixed.map((m) => '  ' + m).join('\n') || '  (无)'}`);
