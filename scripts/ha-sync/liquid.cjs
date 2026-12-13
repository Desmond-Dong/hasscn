// HA fork → rspress 正文液体标签转换器
// 覆盖：term/my/details/admonitions/icon/raw/configuration/capture/assign/
//       if/unless/elif/else/for/include/{{ 变量 }}
// 处理不了的标签原样保留并记入 flags
const fs = require('fs');
const path = require('path');
const { FORK } = require('./sections.cjs');

const INCLUDES_DIR = path.join(FORK, 'source', '_includes');

let includeCache = {};
let renderSeq = 0; // 每次 renderLiquid 用唯一前缀，避免嵌套 include 误还原外层的占位符
const fenceStore = new Map(); // id → 当前渲染作用域遮蔽的围栏/行内代码

// 把当前作用域里被遮蔽的代码围栏还原（options 块解析前需要看到真实围栏）
function unmaskActive(text) {
  return text.replace(/\u0000(\d+):(\d+)\u0000/g, (m, id, i) => {
    const arr = fenceStore.get(Number(id));
    return arr ? arr[Number(i)] : m;
  });
}
function readInclude(rel) {
  if (!(rel in includeCache)) {
    const p = path.join(INCLUDES_DIR, rel);
    includeCache[rel] = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
  }
  return includeCache[rel];
}

// —— 表达式求值 ——
function resolvePath(expr, ctx) {
  expr = expr.trim();
  if (/^["'].*["']$/.test(expr)) return expr.slice(1, -1);
  if (expr === 'true') return true;
  if (expr === 'false') return false;
  if (/^\d+(\.\d+)?$/.test(expr)) return Number(expr);
  const parts = expr.split('.');
  // capture/assign 设置的变量（含嵌套如 forloop.first）优先
  if (ctx.vars) {
    let v = ctx.vars;
    let ok = true;
    for (const p of parts) {
      if (v == null || typeof v !== 'object' || !(p in v)) { ok = false; break; }
      v = v[p];
    }
    if (ok) return v;
  }
  let cur = ctx;
  for (const p of parts) {
    if (cur == null) return undefined;
    cur = cur[p];
  }
  // include 参数以裸名引用时回退到 ctx.include
  if (cur == null && !/^(page|include|site)\b/.test(expr) && ctx.include) {
    cur = ctx.include;
    for (const p of parts) {
      if (cur == null) return undefined;
      cur = cur[p];
    }
  }
  return cur;
}

function evalCondition(cond, ctx) {
  // 按 or 拆分（包含 and 的子条件从左到右简单处理）
  const orParts = cond.split(/\s+or\s+/);
  return orParts.some((part) => {
    const andParts = part.split(/\s+and\s+/);
    return andParts.every((c) => evalSingle(c.trim(), ctx));
  });
}

function evalSingle(c, ctx) {
  if (!c) return false;
  let m = c.match(/^(.+?)\s*(==|!=|contains|>=|<=|>|<)\s*(.+)$/);
  if (m) {
    const [, l, op, r] = m;
    const lv = resolvePath(l, ctx);
    const rv = resolvePath(r, ctx);
    const ls = Array.isArray(lv) ? lv.join('|') : String(lv ?? '');
    const rs = Array.isArray(rv) ? rv.join('|') : String(rv ?? '');
    switch (op) {
      case '==': return ls === rs;
      case '!=': return ls !== rs;
      case 'contains': return (typeof lv === 'string' && lv.includes(rv)) || (Array.isArray(lv) && lv.includes(rv));
      case '>=': return Number(lv) >= Number(rv);
      case '<=': return Number(lv) <= Number(rv);
      case '>': return Number(lv) > Number(rv);
      case '<': return Number(lv) < Number(rv);
    }
  }
  return !!resolvePath(c, ctx); // 纯变量真值判断
}

// 拆分过滤器参数（尊重引号内的逗号）
function splitArgs(arg) {
  const out = [];
  let cur = '';
  let quote = null;
  for (const ch of arg) {
    if (quote) {
      cur += ch;
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
    } else if (ch === ',') {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

function outputExpr(expr, ctx, keepRaw = false) {
  const [pathPart, ...filters] = expr.split('|').map((s) => s.trim());
  let v = resolvePath(pathPart, ctx);
  for (const f of filters) {
    const fm = f.match(/^(\w+)\s*:?\s*(.*)$/);
    if (!fm) continue;
    const [, name, arg] = fm;
    if (name === 'where') {
      // where: "field", value
      const [fieldExpr, valExpr] = splitArgs(arg);
      const field = String(resolvePath(fieldExpr, ctx) ?? fieldExpr).replace(/^["']|["']$/g, '');
      const want = valExpr == null ? undefined : resolvePath(valExpr, ctx);
      v = Array.isArray(v) ? v.filter((x) => x && String(x[field] ?? '') === String(want ?? '')) : [];
    } else if (name === 'map') {
      const field = String(resolvePath(arg, ctx) ?? arg).replace(/^["']|["']$/g, '');
      v = Array.isArray(v) ? v.map((x) => (x == null ? x : x[field])) : [];
    } else if (name === 'first') v = Array.isArray(v) ? v[0] : v;
    else if (name === 'last') v = Array.isArray(v) ? v[v.length - 1] : v;
    else if (name === 'join') v = Array.isArray(v) ? v.join(resolvePath(arg, ctx) ?? '') : v;
    else if (name === 'split') v = String(v ?? '').split(resolvePath(arg, ctx) ?? '');
    else if (name === 'default' && (v == null || v === '')) v = resolvePath(arg, ctx);
    else if (name === 'size') v = Array.isArray(v) ? v.length : String(v ?? '').length;
    else if (name === 'prepend') v = resolvePath(arg, ctx) + v;
    else if (name === 'append') v = v + resolvePath(arg, ctx);
    else if (name === 'capitalize') v = v ? String(v).charAt(0).toUpperCase() + String(v).slice(1).toLowerCase() : v;
    else if (name === 'upcase') v = String(v ?? '').toUpperCase();
    else if (name === 'downcase') v = String(v ?? '').toLowerCase();
    else if (name === 'slice') {
      const start = Number(arg) || 0;
      v = Array.isArray(v) ? v[start] : String(v ?? '').slice(start);
    } else if (name === 'sort_natural') {
      const key = arg.replace(/^['"]|['"]$/g, '');
      v = [...v].sort((a, b) => String(a[key]).toLowerCase() < String(b[key]).toLowerCase() ? -1 : 1);
    } else if (name === 'markdownify') {
      // 正文里直接输出 markdown 文本
    }
  }
  if (keepRaw) return v;
  return v == null ? '' : String(v);
}

// —— my 按钮 ——
function renderMy(tagBody, ctx, flags) {
  const name = tagBody.trim().split(/\s+/)[0];
  let title = '';
  let domain = '';
  const titleM = tagBody.match(/title="([\s\S]*?)"/);
  if (titleM) title = titleM[1];
  const domainM = tagBody.match(/\b(?:domain|brand)=("[^"]*"|[\w.]+)/);
  if (domainM) {
    const v = domainM[1];
    domain = /^"/.test(v) ? v.slice(1, -1) : resolvePath(v, ctx) || '';
  }
  if (!title) {
    title = MY_DEFAULT_TITLES[name];
    if (!title) {
      flags.push(`my:${name}`);
      title = name;
    }
  }
  const alt = `Open ${title} in your Home Assistant instance.`;
  const qs = domain ? `?domain=${domain}` : '';
  return `[![${alt}](https://my.home-assistant.io/badges/${name}.svg)](https://my.home-assistant.io/redirect/${name}/${qs})`;
}

// —— 自包含标签 ——
function linkRoute(p) {
  const MAP = {
    _integrations: 'integrations', _docs: 'docs', _dashboards: 'dashboards',
    _faq: 'faq', _posts: 'blog',
    _actions: 'actions', _conditions: 'conditions', _triggers: 'triggers',
    _template_functions: 'template-functions', _building_blocks: 'building-blocks',
    _connectivity: 'connectivity',
  };
  const base = p.replace(/\.(markdown|md|html)$/, '');
  const seg = base.split('/');
  const first = MAP[seg[0]] || seg[0];
  return `/home-assistant/${[first, ...seg.slice(1)].join('/')}/`;
}

// 常见术语的中文写法（术语标签在中文语境里直接输出中文，避免“灯光entity”这类粘连）
const TERM_ZH = {
  integration: '集成', integrations: '集成',
  entity: '实体', entities: '实体',
  device: '设备', devices: '设备',
  automation: '自动化', automations: '自动化',
  sensor: '传感器', sensors: '传感器',
  helper: '辅助元素', helpers: '辅助元素',
  area: '区域', areas: '区域',
  template: '模板', templates: '模板',
  trigger: '触发器', triggers: '触发器',
  action: '动作', actions: '动作',
  condition: '条件', conditions: '条件',
  state: '状态', states: '状态',
  notification: '通知', notifications: '通知',
  calendar: '日历', calendars: '日历',
  polling: '轮询', poll: '轮询',
  'conversation agent': '对话代理',
  'AI tools': 'AI 工具',
  'Home Assistant Operating System': 'Home Assistant Operating System',
  'Home Assistant Container': 'Home Assistant Container',
  configuration: '配置',
  service: '服务', services: '服务',
  event: '事件', events: '事件',
  scene: '场景', scenes: '场景',
  script: '脚本', scripts: '脚本',
  group: '组',
  label: '标签', labels: '标签',
  app: '应用', apps: '应用',
  blueprint: '蓝图', blueprints: '蓝图',
  'more info dialog': '更多信息对话框',
  'long-term statistics': '长期统计',
  dashboard: '仪表盘', dashboards: '仪表盘',
  card: '卡片', cards: '卡片',
  domain: '域', domains: '域',
  'add-on': '附加组件', 'add-ons': '附加组件',
  'Home Assistant': 'Home Assistant',
  floor: '楼层', floors: '楼层',
  update: '更新', updates: '更新',
  'event entity': '事件实体',
  'binary sensor': '二进制传感器', 'binary sensors': '二进制传感器',
  'device tracker': '设备跟踪器', 'device trackers': '设备跟踪器',
  'long-term statistics': '长期统计',
};

// 大小写不敏感查找（{% term Event %} / {% term "Long-term statistics" %}）
const TERM_ZH_LC = Object.fromEntries(Object.entries(TERM_ZH).map(([k, v]) => [k.toLowerCase(), v]));
function termZh(key) {
  return TERM_ZH[key] || TERM_ZH_LC[String(key).toLowerCase()];
}

function renderSelfTags(text, ctx, flags, near = '') {
  return text
    .replace(/\{%-?\s*term\s+([\s\S]+?)\s*-?%\}/g, (m, rawBody) => {
      const body = rawBody.trim();
      let key = body, label = null;
      const onlyQuoted = body.match(/^"([^"]*)"$|^'([^']*)'$/);
      const withLabel = body.match(/^([\w.-]+)(?:\s+(?:"([^"]*)"|'([^']*)'|(\S+)))?$/);
      if (onlyQuoted) {
        label = onlyQuoted[1] ?? onlyQuoted[2];
        key = label;
      } else if (withLabel) {
        key = withLabel[1];
        label = withLabel[2] ?? withLabel[3] ?? withLabel[4] ?? null;
      }
      const cjkNear = /[\u4e00-\u9fff]/.test(near);
      // 显式标签若已含中文，取其中文部分（如 "polling 轮询" → 轮询）
      if (label && /[\u4e00-\u9fff]/.test(label)) {
        const zhPart = label.match(/[\u4e00-\u9fff][\s\S]*$/);
        if (zhPart) return zhPart[0].trim();
      }
      if (cjkNear && termZh(key)) return termZh(key);
      return label ?? key;
    })
    .replace(/\{%-?\s*icon\s+["']?mdi:([a-z0-9-]+)["']?(?:\s+title="[^"]*")?\s*-?%\}/gi, '[mdi:$1]')
    .replace(/\{%-?\s*icon\s+["']?([\w-]+:[\w-]+)["']?(?:\s+title="([^"]*)")?\s*-?%\}/gi,
      (_, ic, t) => `<iconify-icon inline title="${t || ic}" icon="${ic}"></iconify-icon>`)
    .replace(/\{%-?\s*link\s+([\w./-]+)\s*-?%\}/g, (_, p) => linkRoute(p))
    .replace(/\{%-?\s*my\s+([^%}]+?)\s*-?%\}/g, (_, body) => renderMy(body, ctx, flags))
    .replace(/\{%-?\s*(assign|set)\s+(\w+)\s*=\s*([\s\S]*?)\s*-?%\}/g, (_, tag, k, v) => {
      ctx.vars[k] = tag === 'set' && /\{\{/.test(v)
        ? renderOutputs(v, ctx).trim()
        : outputExpr(v, ctx, true);
      return '';
    })
    .replace(/\{%-?\s*break\s*-?%\}/g, '')
    .replace(/\{%-?\s*continue\s*-?%\}/g, '');
}

// —— 找匹配的成对 end 标签（考虑同类嵌套） ——
function findBlock(text, startIdx, tagName, endName) {
  const re = new RegExp(`\\{%-?\\s*(${tagName}|${endName})\\b[\\s\\S]*?%\\}`, 'g');
  re.lastIndex = startIdx;
  let depth = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m[1] === tagName) depth++;
    else {
      depth--;
      if (depth === 0) return { contentStart: m.index, endMatchEnd: re.lastIndex };
    }
  }
  return null;
}

// {{ 表达式 }} 输出：跳过代码围栏与行内代码（Jinja 模板示例不能动）
function renderOutputs(text, ctx) {
  const segments = text.split(/(```[\s\S]*?```|`[^`\n]*`)/g);
  for (let i = 0; i < segments.length; i += 2) {
    segments[i] = segments[i].replace(/\{\{\s*([\s\S]*?)\s*\}\}/g, (_, e) => outputExpr(e, ctx));
  }
  return segments.join('');
}

// my 按钮常用默认标题（与目标站既有徽章 alt 风格一致）
const MY_DEFAULT_TITLES = {
  integrations: '**Settings** > **Devices & services**',
  config_flow_start: '**Add integration**',
  add_matter_device: '**Add device**',
  add_zigbee_device: '**Add device**',
  add_zwave_device: '**Add device**',
  entities: '**Entities**',
  automations: '**Settings** > **Automations & scenes**',
  logs: '**Settings** > **System** > **Logs**',
  repairs: '**Settings** > **System** > **Repairs**',
  profile: '**your profile**',
  system_health: '**System information**',
  helpers: '**Helpers**',
  developer_services: '**Settings** > **Developer tools** > **Actions**',
  tools_actions: '**Settings** > **Developer tools** > **Actions**',
  tools_events: '**Settings** > **Developer tools** > **Events**',
  developer_events: '**Settings** > **Developer tools** > **Events**',
  developer_states: '**Settings** > **Developer tools** > **States**',
  developer_templates: '**Settings** > **Developer tools** > **Template**',
  update: '**Updates**',
  updates: '**Updates**',
  backup: '**Backups**',
  energy: '**Energy dashboard**',
  hardware: '**Settings** > **Devices & services** > **Hardware**',
  network: '**Settings** > **System** > **Network**',
  storage: '**Settings** > **System** > **Storage**',
  server_controls: '**Settings** > **System** > **Server controls**',
  voice_assistants: '**Settings** > **Voice assistants**',
  areas: '**Areas, labels & zones**',
  tags: '**Tags**',
  scenes: '**Scenes**',
  scripts: '**Scripts**',
  blueprint: '**Blueprints**',
  zone: '**Zones**',
  devices: '**Devices**',
  configuration: '**Settings**',
  analytics: 'Analytics',
  my: 'Home Assistant',
  supervisor_addon: '**Add-on**',
  blueprint_import: '**Import blueprint**',
  integration: '**Integrations**',
  bluetooth_connection_monitor: 'Bluetooth connection monitor',
  bluetooth_advertisement_monitor: 'Bluetooth advertisement monitor',
  profile_browser: 'Browser ID',
  tools_perform_action: '**Settings** > **Developer tools** > **Actions**',
  general: '**Settings** > **System** > **General**',
  supervisor_backups: '**Backups**',
  config_energy: '**Energy dashboard**',
  info: '**About**',
  supervisor: '**Add-ons**',
  developer_call_service: '**Settings** > **Developer tools** > **Actions**',
  supervisor_add_addon_repository: '**Add-on repositories**',
  developer_statistics: '**Settings** > **Developer tools** > **Statistics**',
  config: '**Settings**',
  people: '**People**',
  developer_template: '**Settings** > **Developer tools** > **Template**',
  history: '**History**',
  labels: '**Labels**',
  labs: '**Settings** > **System** > **Labs**',
};

// —— action/condition/trigger/模板函数参考页专用块 ——
// 极简 YAML 映射解析：顶层键 + 缩进属性；支持 | / > 块标量
function parseYamlProps(text) {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const indentOf = (s) => (s.match(/^ */) || [''])[0].length;
  const unquote = (s) => s.replace(/^["']|["']$/g, '');
  const collapse = (block, style) => {
    if (!block.length) return '';
    const indents = block.filter((l) => l.trim()).map(indentOf);
    const min = indents.length ? Math.min(...indents) : 0;
    const rows = block.map((l) => l.slice(min).replace(/\s+$/, ''));
    if (style === '>') {
      // 折叠：空行分段，段内换行变空格
      const out = [];
      let para = [];
      for (const l of rows) {
        if (!l.trim()) {
          if (para.length) { out.push(para.join(' ')); para = []; }
          if (out.length && out[out.length - 1] !== '') out.push('');
        } else para.push(l.trim());
      }
      if (para.length) out.push(para.join(' '));
      return out.join('\n').trim();
    }
    return rows.join('\n').trim();
  };

  const out = [];
  let cur = null;
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const top = line.match(/^([^\s:#][^:]*):\s*(.*)$/);
    if (top && indentOf(line) === 0) {
      cur = { name: top[1], props: {} };
      out.push(cur);
      const v = top[2].trim();
      if (/^[|>][+-]?$/.test(v)) {
        const block = [];
        i++;
        while (i < lines.length && (!lines[i].trim() || indentOf(lines[i]) > 0)) { block.push(lines[i]); i++; }
        cur.props.__value = collapse(block, v[0]);
        continue;
      }
      cur.props.__value = unquote(v);
      i++;
      continue;
    }
    const sub = line.match(/^\s+([^\s:]+):\s*(.*)$/);
    if (cur && sub) {
      const v = sub[2].trim();
      if (/^[|>][+-]?$/.test(v)) {
        const baseIndent = indentOf(line);
        const block = [];
        i++;
        while (i < lines.length && (!lines[i].trim() || indentOf(lines[i]) > baseIndent)) { block.push(lines[i]); i++; }
        cur.props[sub[1]] = collapse(block, v[0]);
        continue;
      }
      cur.props[sub[1]] = unquote(v);
      i++;
      continue;
    }
    i++;
  }
  return out;
}

// options_ui / options_yaml / function_parameters → 选项清单
// 描述可能包含列表/代码块（上游用 YAML 块标量书写），保留多行结构，续行缩进归入列表项
function indentBlock(text, pad = '  ') {
  return text.split('\n').map((l) => (l.trim() ? pad + l : '')).join('\n');
}

function renderOptionsList(inner, ctx, flags) {
  // 还原外层遮蔽的代码围栏（选项示例里的 {{ include.* }} 需要渲染）
  let raw = unmaskActive(inner);
  // 围栏内的 include 变量也按上游语义替换（renderOutputs 默认跳过代码片段）
  raw = raw.replace(/\{\{\s*(include\.[\w.]+)\s*\}\}/g, (_, e) => outputExpr(e, ctx));
  const rendered = renderLiquidCore(raw, ctx, flags, 1);
  if (process.env.HA_DBG_OPT) console.error(`OPT INNER=\n${rendered}`);
  const items = parseYamlProps(rendered);
  const rows = [];
  for (const it of items) {
    const desc = String(it.props.description ?? it.props.__value ?? '')
      .replace(/\r\n/g, '\n')
      .replace(/^\s*\n/, '')
      .replace(/\s+$/, '');
    const bits = [];
    if (it.props.type) bits.push(`\`${it.props.type}\``);
    if (String(it.props.required).toLowerCase() === 'true') bits.push('必需');
    else if (String(it.props.required).toLowerCase() === 'false') bits.push('可选');
    if (it.props.default) bits.push(`默认 \`${it.props.default}\``);
    const head = `- **\`${it.name}\`**${bits.length ? `（${bits.join('，')}）` : ''}`;
    if (!desc) { rows.push(head); continue; }
    const lines = desc.split('\n');
    const first = lines.shift();
    rows.push(`${head}：${first}`);
    if (lines.length) rows.push(indentBlock(lines.join('\n')));
  }
  return rows.join('\n');
}

const USAGE_LABELS = {
  function: '作为函数',
  filter: '作为过滤器',
  test: '作为测试',
  template: '模板',
  action: '作为动作',
  value: '值',
};

function codeFence(value, lang) {
  const text = String(value ?? '').replace(/\s+$/, '');
  return `\`\`\`${lang}\n${text}\n\`\`\``;
}

function renderOutputLine(output, type) {
  const t = String(output ?? '').replace(/\s+$/, '');
  if (!t) return '';
  const label = type ? `输出（\`${type}\`）` : '输出';
  if (t.includes('\n')) return `${label}：\n\n${codeFence(t, 'text')}`;
  return `${label}：\`${t}\``;
}

// {% template_function_usage %}：一个或多个 --- 分隔的用法变体
function renderTemplateUsage(inner) {
  const docs = inner.split(/^---\s*$/m).map((d) => d.trim()).filter(Boolean);
  const blocks = [];
  for (const doc of docs) {
    const items = parseYamlProps(doc);
    if (!items.length) continue;
    const map = {};
    for (const it of items) map[it.name] = it.props.__value;
    const key = ['function', 'filter', 'test', 'template', 'action', 'value'].find((k) => map[k] != null);
    if (!key) continue;
    const parts = [`**${USAGE_LABELS[key] || key}**`, '', codeFence(map[key], 'jinja')];
    const outLine = renderOutputLine(map.output, map.type);
    if (outLine) parts.push('', outLine);
    blocks.push(parts.join('\n'));
  }
  return blocks.join('\n\n');
}

// {% example %}（模板函数页）：template/automation + output + type
function looksLikeTemplateExample(inner) {
  return /(^|\n)(template|automation|output|filter|function|test|value):/.test(inner)
    && !/(^|\n)(action|condition|trigger):/.test(inner);
}

function renderTemplateExample(inner) {
  const items = parseYamlProps(inner);
  if (!items.length) return '';
  const map = {};
  for (const it of items) map[it.name] = it.props.__value;
  const parts = [];
  if (map.title) parts.push(`**${map.title}**`, '');
  const yamlKey = ['automation', 'action', 'condition', 'trigger'].find((k) => map[k] != null);
  const codeKey = yamlKey || ['template', 'filter', 'function', 'test', 'value'].find((k) => map[k] != null);
  if (codeKey) parts.push(codeFence(map[codeKey], yamlKey ? 'yaml' : 'jinja'));
  const outLine = renderOutputLine(map.output, map.type);
  if (outLine) parts.push('', outLine);
  return parts.join('\n');
}

// —— 主渲染器 ——
// ctx: { page, include, site, vars }
const ENDS = {
  capture: 'endcapture', if: 'endif', unless: 'endunless', for: 'endfor',
  raw: 'endraw', details: 'enddetails', note: 'endnote', tip: 'endtip',
  warning: 'endwarning', important: 'endimportant', caution: 'endcaution',
  danger: 'enddanger', configuration: 'endconfiguration',
  configuration_basic: 'endconfiguration_basic', comment: 'endcomment',
  tabbed_block: 'endtabbed_block', labs: 'endlabs', options_ui: 'endoptions_ui',
  options_yaml: 'endoptions_yaml',
  template_function_usage: 'endtemplate_function_usage',
  function_parameters: 'endfunction_parameters',
  highlight: 'endhighlight', case: 'endcase', example: 'endexample', jinja: 'endjinja',
};
const ADMONITION = new Set(['note', 'tip', 'warning', 'important', 'caution', 'danger']);

function renderLiquid(text, ctx, flags, depth = 0) {
  if (depth > 8) return text;
  // 遮蔽代码围栏/行内代码，避免吞掉 Jinja 教学内容里的 {% %} 与 {{ }}
  const fences = [];
  const id = ++renderSeq;
  const masked = text.replace(/```[\s\S]*?```|`[^`\n]*`/g, (m) => {
    fences.push(m);
    return `\u0000${id}:${fences.length - 1}\u0000`;
  });
  fenceStore.set(id, fences);
  const restore = new RegExp(`\\u0000${id}:(\\d+)\\u0000`, 'g');
  const result = renderLiquidCore(masked, ctx, flags, depth)
    .replace(restore, (_, i) => fences[Number(i)]);
  fenceStore.delete(id);
  return result;
}

function renderLiquidCore(text, ctx, flags, depth = 0) {
  let out = '';
  let i = 0;
  while (i < text.length) {
    const open = text.indexOf('{%', i);
    if (open < 0) { out += renderOutputs(text.slice(i), ctx); break; }
    out += renderOutputs(text.slice(i, open), ctx);

    const tagM = text.slice(open).match(/^\{%-?\s*([a-z_]+)\s*([\s\S]*?)\s*-?%\}/);
    if (!tagM) { out += '{%'; i = open + 2; continue; }
    const [, tag, tagBody] = tagM;
    const afterTag = open + tagM[0].length;

    // 成对块标签
    if (ENDS[tag]) {
      const blk = findBlock(text, open, tag, ENDS[tag]);
      if (!blk) { flags.push(`unmatched:${tag}@${open}`); i = afterTag; continue; }
      const inner = text.slice(afterTag, blk.contentStart);
      if (tag === 'raw' || tag === 'comment') {
        out += tag === 'comment' ? '' : inner;
      } else if (tag === 'capture') {
        ctx.vars[tagBody.trim()] = renderLiquidCore(inner, ctx, flags, depth + 1).trim();
      } else if (tag === 'if' || tag === 'unless') {
        out += renderIfChain(text, open, tag, ENDS[tag], ctx, flags, depth);
        i = blk.endMatchEnd;
        continue;
      } else if (tag === 'for') {
        out += renderFor(tagBody, inner, ctx, flags, depth);
      } else if (tag === 'details') {
        const title = (tagBody.match(/"([^"]*)"/) || [, '详情'])[1];
        const rendered = renderLiquidCore(inner, ctx, flags, depth + 1).trim();
        out += `<details>\n<summary>${title}</summary>\n\n${rendered}\n\n</details>`;
      } else if (ADMONITION.has(tag)) {
        const rendered = renderLiquidCore(inner, ctx, flags, depth + 1).trim();
        out += `:::${tag}\n${rendered}\n:::`;
      } else if (tag === 'configuration') {
        // 目标约定：configuration 块展开为裸 yaml 代码块（内容原样保留，含 Jinja 示例）
        const rendered = inner.trim();
        out += rendered.includes('```') ? rendered : `\`\`\`yaml\n${rendered}\n\`\`\``;
      } else if (tag === 'example') {
        // 模板函数页的 example 是 template/automation + output 结构，不能按 YAML 配置展开
        if (ctx.page && ctx.page.function_name && looksLikeTemplateExample(inner)) {
          out += renderTemplateExample(inner);
        } else {
          const rendered = inner.trim();
          const fenced = rendered.includes('```') ? rendered : `\`\`\`yaml\n${rendered}\n\`\`\``;
          out += `<details>\n<summary>示例 YAML 配置</summary>\n\n${fenced}\n\n</details>`;
        }
      } else if (tag === 'configuration_basic') {
        out += renderOptionsList(inner, ctx, flags);
      } else if (tag === 'case') {
        out += renderCase(tagBody, inner, ctx, flags, depth);
      } else if (tag === 'labs') {
        const rendered = renderLiquidCore(inner, ctx, flags, depth + 1).trim();
        out += `:::note Labs 预览\n${rendered}\n:::`;
      } else if (tag === 'options_ui' || tag === 'options_yaml' || tag === 'function_parameters') {
        out += renderOptionsList(inner, ctx, flags);
      } else if (tag === 'template_function_usage') {
        // 内容是 Jinja 示例，不能执行 Liquid
        out += renderTemplateUsage(inner);
      } else if (tag === 'tabbed_block') {
        // 目标约定：tab 块展开为 ### 小节
        let tabsOut = '';
        for (const tab of parseTabs(inner)) {
          const title = outputExpr(tab.title, ctx).trim();
          if (!title && !tab.content.trim()) continue;
          if (title) tabsOut += `### ${title}\n\n`;
          const content = renderLiquidCore(dedent(tab.content).trim(), ctx, flags, depth + 1);
          if (content.trim()) tabsOut += `${content.trim()}\n\n`;
        }
        out += tabsOut.trim();
      } else if (tag === 'jinja') {
        // 行内 Jinja 代码示例：原样反引号包裹
        out += `\`${inner.trim()}\``;
      } else if (tag === 'highlight') {
        flags.push(`block:${tag}`);
        out += renderLiquidCore(inner, ctx, flags, depth + 1);
      } else {
        out += renderLiquidCore(inner, ctx, flags, depth + 1);
      }
      i = blk.endMatchEnd;
      continue;
    }

    // 自包含标签
    if (tag === 'include') {
      out += renderInclude(tagBody, ctx, flags, depth);
    } else if (tag === 'blueprint_example') {
      flags.push(`blueprint_example:${tagBody.trim()}`);
    } else if (['my', 'term', 'icon', 'assign', 'set', 'link'].includes(tag)) {
      const one = text.slice(open).match(/^(\{%-?\s*(?:my|term|icon|assign|set|link)[\s\S]*?%\})/);
      const lineStart = text.lastIndexOf('\n', open - 1) + 1;
      const nl = text.indexOf('\n', afterTag);
      const near = text.slice(lineStart, nl < 0 ? text.length : nl);
      out += renderSelfTags(one[1], ctx, flags, near);
      i = open + one[1].length;
      continue;
    } else if (/^end/.test(tag) || ['else', 'elsif', 'when', 'macro'].includes(tag)) {
      flags.push(`stray:${tag}`);
    } else {
      flags.push(`unknown:${tag}`);
      out += text.slice(open, afterTag);
    }
    i = afterTag;
  }
  return out;
}

// if / elsif / else / endif 链（浅层实现：处理 include 模板中的常见结构）
function renderIfChain(text, startIdx, tag, endName, ctx, flags, depth) {
  const neg = tag === 'unless';
  // 用 token 扫描找分支边界（考虑嵌套同类块）
  const tokens = [];
  const re = new RegExp(`\\{%-?\\s*(${tag}|elsif|else|${endName})\\b[\\s\\S]*?%\\}`, 'g');
  re.lastIndex = text.slice(startIdx).match(new RegExp(`\\{%-?\\s*${tag}\\b[^%}]*-?%\\}`)).index + startIdx;
  let d = 0;
  let m;
  while ((m = re.exec(text))) {
    const t = m[1];
    if (t === tag) d++;
    if (t === endName) {
      d--;
      if (d === 0) { tokens.push({ type: endName, idx: m.index, end: re.lastIndex }); break; }
    }
    if (d === 1 && (t === 'elsif' || t === 'else')) tokens.push({ type: t, idx: m.index, end: re.lastIndex, cond: t === 'else' ? null : m[0].replace(/^\{%-?\s*\w+\s*/, '').replace(/-?%\}$/, '').trim() });
    if (d === 1 && t === tag) tokens.push({ type: 'open', idx: m.index, end: re.lastIndex, cond: m[0].replace(/^\{%-?\s*\w+\s*/, '').replace(/-?%\}$/, '').trim() });
  }
  if (!tokens.length) { flags.push(`unmatched:${tag}`); return ''; }
  const branches = [];
  for (let k = 0; k < tokens.length; k++) {
    const tk = tokens[k];
    if (tk.type === 'open') branches.push({ cond: tk.cond, start: tk.end, end: tokens[k + 1] ? tokens[k + 1].idx : tk.end });
    else if (tk.type === 'elsif' || tk.type === 'else') branches.push({ cond: tk.type === 'else' ? '__else__' : tk.cond, start: tk.end, end: tokens[k + 1] ? tokens[k + 1].idx : tk.end });
  }
  for (const br of branches) {
    let ok;
    if (br.cond === '__else__' || br.cond == null) ok = true;
    else {
      ok = evalCondition(br.cond, ctx);
      if (neg) ok = !ok;
    }
    if (ok) return renderLiquidCore(text.slice(br.start, br.end), ctx, flags, depth + 1);
  }
  return '';
}

// for 循环（仅集合遍历）
function renderFor(tagBody, inner, ctx, flags, depth) {
  const m = tagBody.match(/(\w+)\s+in\s+([\w.]+)/);
  if (!m) { flags.push('for:?'); return ''; }
  const [, varName, collPath] = m;
  const coll = resolvePath(collPath, ctx);
  if (!Array.isArray(coll)) { flags.push(`for-empty:${collPath}`); return ''; }
  let out = '';
  for (let idx = 0; idx < coll.length; idx++) {
    ctx.vars[varName] = coll[idx];
    ctx.vars.forloop = { first: idx === 0, last: idx === coll.length - 1, index: idx + 1 };
    out += renderLiquidCore(inner, ctx, flags, depth + 1);
  }
  delete ctx.vars[varName];
  delete ctx.vars.forloop;
  return out;
}

// —— tabbed_block 的 YAML-ish 解析：- title: X / content: | 缩进块 ——
function parseTabs(inner) {
  const tabs = [];
  const lines = inner.split('\n');
  let cur = null;
  let inContent = false;
  let contentIndent = 0;
  for (const line of lines) {
    const item = line.match(/^\s*-\s+title:\s*(.*)$/);
    if (item) {
      if (cur) tabs.push(cur);
      cur = { title: item[1].trim(), content: '' };
      inContent = false;
      continue;
    }
    const contentKey = cur && line.match(/^(\s*)content:\s*\|?\s*$/);
    if (contentKey) {
      inContent = true;
      contentIndent = contentKey[1].length + 2;
      continue;
    }
    if (cur && inContent) {
      if (line.trim() === '') { cur.content += '\n'; continue; }
      const indent = line.match(/^ */)[0].length;
      if (indent < contentIndent) { inContent = false; if (cur) tabs.push(cur); cur = null; }
      else cur.content += `${line.slice(contentIndent)}\n`;
    }
  }
  if (cur) tabs.push(cur);
  return tabs;
}

function dedent(text) {
  const lines = text.split('\n');
  let min = Infinity;
  for (const l of lines) {
    if (!l.trim()) continue;
    min = Math.min(min, l.match(/^ */)[0].length);
  }
  if (!Number.isFinite(min)) return text;
  return lines.map((l) => l.slice(min)).join('\n');
}

// —— case / when / else ——
function renderCase(tagBody, inner, ctx, flags, depth) {
  const subject = resolvePath(tagBody.trim(), ctx);
  const branches = [];
  // 只识别顶层 when/else，跳过嵌套 if/for 分支里的 else
  const re = /\{%-?\s*(if|unless|for|case|when|else|elsif|endif|endunless|endfor|endcase)\b[\s\S]*?%\}/g;
  let m;
  let nested = 0;
  let cur = null;
  let curEnd = 0;
  while ((m = re.exec(inner))) {
    const t = m[1];
    if (t === 'if' || t === 'unless' || t === 'for' || t === 'case') { nested++; continue; }
    if (t === 'endif' || t === 'endunless' || t === 'endfor' || t === 'endcase') { nested--; continue; }
    if (nested !== 0) continue;
    if (cur) branches.push({ values: cur.values, start: curEnd, end: m.index });
    cur = {
      values: t === 'else' ? '__else__' : (m[0].match(/"([^"]*)"|'([^']*)'/g) || []).map((s) => s.slice(1, -1)),
    };
    curEnd = re.lastIndex;
  }
  if (cur) branches.push({ values: cur.values, start: curEnd, end: inner.length });
  for (const br of branches) {
    if (br.values === '__else__' || (Array.isArray(br.values) && br.values.includes(String(subject)))) {
      return renderLiquidCore(inner.slice(br.start, br.end), ctx, flags, depth + 1);
    }
  }
  return '';
}

// include 展开
function renderInclude(tagBody, ctx, flags, depth) {
  const m = tagBody.match(/^([\w./-]+)/);
  if (!m) { flags.push('include:?'); return ''; }
  const rel = m[1];
  if (rel === 'integrations/device_list.html') {
    // 认证设备目录数据由 Rake 从 works-with.home-assistant.io 下载，fork 中没有 → 与旧迁移一致，跳过
    flags.push('device_list:no-data');
    return '';
  }
  if (rel === 'dashboard/demo.html') {
    // 交互式卡片演示依赖 upstream JS + _data/dashboard_demos.yml，静态站只保留说明文字
    flags.push('demo:skipped');
    const cap = tagBody.match(/caption="([^"]*)"/);
    return cap ? `> 交互式演示：${cap[1]}` : '';
  }
  const src = readInclude(rel);
  if (src == null) { flags.push(`include-missing:${rel}`); return ''; }
  const incCtx = {};
  const withM = tagBody.match(/\swith\s+([\w.]+)/);
  if (withM) incCtx.name = resolvePath(withM[1], ctx);
  const kvRe = /(\w+)=("[^"]*"|'[^']*'|[\w.]+)/g;
  let km;
  while ((km = kvRe.exec(tagBody))) {
    const [, k, v] = km;
    incCtx[k] = /^["']/.test(v) ? v.slice(1, -1) : resolvePath(v, ctx);
  }
  const inner = {
    page: ctx.page,
    site: ctx.site,
    include: { ...ctx.include, ...incCtx },
    vars: { ...ctx.vars },
  };
  return renderLiquid(src, inner, flags, depth + 1);
}

module.exports = {
  INCLUDES_DIR, readInclude,
  resolvePath, evalCondition, outputExpr, renderMy, renderSelfTags, findBlock,
  renderOutputs, MY_DEFAULT_TITLES,
  renderLiquid,
};
