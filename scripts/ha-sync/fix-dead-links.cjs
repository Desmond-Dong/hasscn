// 修复上游删页后的站内死链：可重定向的改指向，其余剥离链接保留文字
const fs = require('fs');
const path = require('path');
const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');
const report = require('./sync-report.json');
const KEEP = new Set(['index', 'authentication/index', 'automation/index', 'blueprint/index',
  'configuration/index', 'energy/index', 'frontend/index', 'organizing/index',
  'scene/index', 'scripts/index', 'tools/index', 'z-wave/index']);

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// 1. 有新家的路由：整站重定向（行内链接与引用定义两种形式）
const REPOINTS = [
  [/docs\/configuration\/customizing-devices/g, 'docs/configuration/customizing-entities'],
  [/docs\/configuration\/templating/g, 'docs/templating'],
  [/docs\/automation\/templating/g, 'docs/templating'],
  [/integrations\/telegram(?![\w-])/g, 'integrations/telegram_bot'],
  [/integrations\/automation(?![\w-])/g, 'docs/automation'],
];

// 2. 已删集成页：引用定义重定向到集成索引；行内链接剥壳保留文字
const deadDoms = [];
for (const [sec, v] of Object.entries(report.sections)) {
  if (sec !== 'integrations') continue;
  for (const rel of v.removedList || []) {
    if (rel === 'index' || rel === 'telegram' || rel === 'automation') continue;
    deadDoms.push(esc(rel));
  }
}
const deadSrc = deadDoms.length ? `(?:${deadDoms.join('|')})` : '(?!)';
const refdefRe = new RegExp(`^(\\[[^\\]]+\\]:\\s*)/home-assistant/integrations/${deadSrc}/?\\s*$`, 'gm');
const inlineRe = new RegExp(`\\[([^\\]\\n]+)\\]\\(/home-assistant/integrations/${deadSrc}/?\\)`, 'g');

let touched = 0, repointed = 0, stripped = 0, refdefed = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!/\.(md|json)$/.test(e.name)) continue;
    const before = fs.readFileSync(p, 'utf8');
    let t = before;
    for (const [re, to] of REPOINTS) {
      t = t.replace(new RegExp(`(\\]\\(|\\]:\\s*)/home-assistant/${re.source}`, 'g'), `$1/home-assistant/${to}`);
    }
    const r1 = t;
    t = t.replace(refdefRe, '$1/home-assistant/integrations/');
    refdefed += countDiff(r1, t);
    const r2 = t;
    t = t.replace(inlineRe, '$1');
    stripped += countDiff(r2, t);
    repointed += countDiff(before, t) - countDiff(r1, t) - countDiff(r2, t) + (r1 === t ? 0 : 0);
    if (t !== before) { fs.writeFileSync(p, t, 'utf8'); touched++; }
  }
})(TGT);

function countDiff(a, b) { return a === b ? 0 : 1; } // 占位（按文件计数）
console.log(`改动文件: ${touched}（重定向规则命中文件含在内）`);
