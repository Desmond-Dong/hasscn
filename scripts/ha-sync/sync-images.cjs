// 同步 upstream 静态资源：把 fork source/images 中缺失或大小不同的文件复制到
// docs/public/home-assistant/images（只增量复制，不删除目标已有文件）
const fs = require('fs');
const path = require('path');

const SRC = 'C:/Users/djhui/Downloads/home-assistant.io/source/images';
const TGT = path.join(__dirname, '..', '..', 'docs', 'public', 'home-assistant', 'images');

let copied = 0;
let skipped = 0;
let bytes = 0;

function walk(dir, rel = '') {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const s = path.join(dir, e.name);
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) {
      walk(s, r);
      continue;
    }
    const t = path.join(TGT, r);
    let need = false;
    if (!fs.existsSync(t)) need = true;
    else {
      const a = fs.statSync(s);
      const b = fs.statSync(t);
      if (a.size !== b.size) need = true;
      else skipped++;
    }
    if (need) {
      fs.mkdirSync(path.dirname(t), { recursive: true });
      fs.copyFileSync(s, t);
      copied++;
      bytes += fs.statSync(s).size;
    }
  }
}

if (fs.existsSync(SRC)) walk(SRC);
console.log(`复制 ${copied} 个文件（${(bytes / 1048576).toFixed(1)} MB），跳过 ${skipped} 个`);
