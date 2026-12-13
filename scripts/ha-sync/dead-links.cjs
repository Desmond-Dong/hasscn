// 扫描正文中指向已删页面的死链
const fs = require('fs');
const path = require('path');
const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const report = require('./sync-report.json');
const KEEP = new Set(['index', 'authentication/index', 'automation/index', 'blueprint/index',
  'configuration/index', 'energy/index', 'frontend/index', 'organizing/index',
  'scene/index', 'scripts/index', 'tools/index', 'z-wave/index']);

// 已删文件 → 站内路由前缀
const routes = [];
for (const [sec, v] of Object.entries(report.sections)) {
  for (const rel of v.removedList || []) {
    if (sec === 'docs' ? KEEP.has(rel) : rel === 'index') continue;
    routes.push(`/home-assistant/${sec}/${rel}`);
  }
}

const hits = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!/\.(md|json)$/.test(e.name)) continue;
    const text = fs.readFileSync(p, 'utf8');
    for (const r of routes) {
      // 边界：后面不接字母数字/-/_（避免命中 xxx_bot / xxx_esphome 等更长域名）
      const fileRe = new RegExp(`${r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w/-])`);
      // 目录式（尾斜杠）：仅当目录落地页存在时视为存活
      const dirAlive = fs.existsSync(path.join(TGT, r.replace('/home-assistant/', ''), 'index.md'));
      const dirRe = new RegExp(`${r.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/`);
      if (fileRe.test(text) || (!dirAlive && dirRe.test(text))) {
        hits.push({ file: path.relative(TGT, p), route: r });
      }
    }
  }
})(TGT);

// 按路由汇总
const byRoute = {};
for (const h of hits) (byRoute[h.route] = byRoute[h.route] || []).push(h.file);
for (const [r, files] of Object.entries(byRoute)) {
  console.log(`${r}  (${files.length} 处)`);
  console.log(files.map((f) => `    ${f}`).join('\n'));
}
console.log(hits.length ? `共 ${hits.length} 处死链` : '无死链');
