// 站内链接重命名规则（单一来源）：渲染后修补与一次性死链修复共用
// 每条规则匹配旧路径（含尾部分界），替换为本站当前在用的路由。
const fs = require('fs');
const path = require('path');
const RENAMES = [
  // 连接方式 slug 改名
  { re: /\/home-assistant\/connectivity\/rf(?![A-Za-z0-9_.-])/g, to: '/home-assistant/connectivity/radio-frequency' },
  { re: /\/home-assistant\/connectivity\/zwave(?![A-Za-z0-9_.-])/g, to: '/home-assistant/connectivity/z-wave' },
  // 模板函数页改名
  { re: /\/home-assistant\/template-functions\/datetime(?![A-Za-z0-9_.-])/g, to: '/home-assistant/template-functions/datetime_test' },
  { re: /\/home-assistant\/template-functions\/count(?![A-Za-z0-9_.-])/g, to: '/home-assistant/template-functions/wordcount' },
  { re: /\/home-assistant\/template-functions\/devices(?![A-Za-z0-9_.-])/g, to: '/home-assistant/template-functions/area_devices' },
  // 仪表盘页改名
  { re: /\/home-assistant\/dashboards\/section(?![A-Za-z0-9_.-])/g, to: '/home-assistant/dashboards/sections' },
  { re: /\/home-assistant\/dashboards\/dashboards-and-views(?![A-Za-z0-9_.-])/g, to: '/home-assistant/dashboards/dashboards' },
  { re: /\/home-assistant\/dashboards\/yaml-mode(?![A-Za-z0-9_.-])/g, to: '/home-assistant/dashboards/dashboards' },
  { re: /\/home-assistant\/dashboards\/changelog(?![A-Za-z0-9_.-])/g, to: '/home-assistant/dashboards' },
  // 旧博客永久链接
  { re: /\/home-assistant\/blog\/2021\/01\/22\/security-disclosure(?![A-Za-z0-9_.-])/g, to: '/home-assistant/blog/2021-01-21-security-disclosure' },
  // 其余旧日期式博客链接 /blog/YYYY/MM/DD/slug → /blog/YYYY-MM-DD-slug
  {
    re: /\/home-assistant\/blog\/(\d{4})\/(\d{2})\/(\d{2})\/([^/?#\s)<>]+)/g,
    to: '/home-assistant/blog/$1-$2-$3-$4',
  },
  // 文档迁移
  { re: /\/home-assistant\/docs\/mqtt\/discovery(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/mqtt' },
  { re: /\/home-assistant\/docs\/mqtt(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/mqtt' },
  { re: /\/home-assistant\/docs\/scripts\/service-calls(?![A-Za-z0-9_.-])/g, to: '/home-assistant/docs/automation/action' },
  { re: /\/home-assistant\/docs\/scripts\/conditions(?![A-Za-z0-9_.-])/g, to: '/home-assistant/conditions' },
  { re: /\/home-assistant\/docs\/scripts\/editor(?![A-Za-z0-9_.-])/g, to: '/home-assistant/docs/script' },
  { re: /\/home-assistant\/docs\/scene\/editor(?![A-Za-z0-9_.-])/g, to: '/home-assistant/docs/scene' },
  { re: /\/home-assistant\/docs\/tools\/quick-bar(?![A-Za-z0-9_.-])/g, to: '/home-assistant/docs/tools' },
  { re: /\/home-assistant\/getting-started\/devices(?![A-Za-z0-9_.-])/g, to: '/home-assistant/docs/configuration/customizing-entities' },
  { re: /\/home-assistant\/more-info\/system-health(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/system_health' },
  // 集成改名（上游已确认 301 目标）
  { re: /\/home-assistant\/integrations\/automations(?![A-Za-z0-9_.-])/g, to: '/home-assistant/docs/automation' },
  { re: /\/home-assistant\/integrations\/miflora(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/xiaomi_ble' },
  { re: /\/home-assistant\/integrations\/zwave(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/zwave_js' },
  { re: /\/home-assistant\/integrations\/zengge(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/led_ble' },
  { re: /\/home-assistant\/integrations\/webhook(?![A-Za-z0-9_.-])/g, to: '/home-assistant/triggers/webhook' },
  { re: /\/home-assistant\/integrations\/telegram_polling(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/telegram_bot' },
  { re: /\/home-assistant\/integrations\/sensor\.buienradar(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/buienradar' },
  { re: /\/home-assistant\/integrations\/generic_ip_camera(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/generic' },
  { re: /\/home-assistant\/integrations\/konnected(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/konnected_esphome' },
  { re: /\/home-assistant\/integrations\/light\.group(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/group' },
  { re: /\/home-assistant\/integrations\/climacell(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/tomorrowio' },
  { re: /\/home-assistant\/integrations\/leviton(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/leviton_z_wave' },
  { re: /\/home-assistant\/integrations\/notify\.group(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/group' },
  { re: /\/home-assistant\/integrations\/sensor\.command_line(?![A-Za-z0-9_.-])/g, to: '/home-assistant/integrations/command_line' },
];

// 旧 /components/<slug> 路由 → /integrations/<slug>
const COMPONENTS_RE = /\/home-assistant\/components\/([a-z0-9_]+)(?![A-Za-z0-9_.-])/g;

function applyRenames(text) {
  let out = text;
  for (const { re, to } of RENAMES) out = out.replace(re, to);
  out = out.replace(COMPONENTS_RE, '/home-assistant/integrations/$1');
  return out;
}

// 上游正文/包含文件里存在以站点根开头的相对链接（/images/...、/integrations/... 等），
// 本站文档挂在 /home-assistant 下，需要整体加前缀。仅在目标确实存在时改写，
// 避免误伤代码示例（如 /local/my_image.jpg）或站外路径。
function makeRootResolver(tgtDir, pubDir) {
  return (p) => {
    if (!p.startsWith('/') || p.startsWith('//')) return p;
    if (p === '/home-assistant' || p.startsWith('/home-assistant/')) return p;
    const clean = p.replace(/[?#].*$/, '');
    const rel = clean.slice(1).replace(/\/$/, '');
    if (!rel) return p;
    let hit = false;
    try {
      hit =
        fs.existsSync(path.join(pubDir, rel)) ||
        fs.existsSync(path.join(tgtDir, `${rel}.md`)) ||
        fs.existsSync(path.join(tgtDir, rel, 'index.md')) ||
        fs.existsSync(path.join(tgtDir, rel));
    } catch {
      hit = false;
    }
    return hit ? `/home-assistant${p}` : p;
  };
}

function prefixRootRelative(text, tgtDir, pubDir) {
  const resolve = makeRootResolver(tgtDir, pubDir);
  const keep = [];
  const keepTok = (m) => `\u0001${keep.push(m) - 1}\u0001`;
  // 围栏代码与行内代码不参与改写
  let out = text.replace(/```[\s\S]*?```/g, keepTok).replace(/`[^`\n]*`/g, keepTok);
  out = out.replace(/\]\((\/[^)\s]+)\)/g, (m, p) => `](${resolve(p)})`);
  out = out.replace(/(\b(?:src|href)=)(['"])(\/[^'"\s>]+)\2/g, (m, a, q, p) => `${a}${q}${resolve(p)}${q}`);
  return out.replace(/\u0001(\d+)\u0001/g, (_, i) => keep[Number(i)]);
}

module.exports = { RENAMES, COMPONENTS_RE, applyRenames, prefixRootRelative };
