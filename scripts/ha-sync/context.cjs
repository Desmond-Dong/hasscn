// HA 同步：元数据加载与 frontmatter 构建（run.cjs 与测试共用）
const fs = require('fs');
const path = require('path');
const { SRC, IOT_LABELS, parseFm } = require('./sections.cjs');

function loadJson(p) {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; }
}

const INTEG_DIR = path.join(SRC, '_data', 'integrations');
const CATEGORIES = loadJson(path.join(SRC, '_data', 'integration_categories.json')) || [];

function categoryLabel(key) {
  const [catSlug, subSlug] = key.split('.');
  const cat = CATEGORIES.find((c) => c.slug === catSlug);
  if (!cat) return null;
  if (!subSlug) return cat.name;
  const sub = (cat.subcategories || []).find((s) => s.slug === subSlug);
  return sub ? sub.name : null;
}

// _actions/*.markdown → 动作列表（actions include 用）
function loadActions() {
  const dir = path.join(SRC, '_actions');
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir)) {
    if (!e.endsWith('.markdown')) continue;
    const { attrs } = parseFm(fs.readFileSync(path.join(dir, e), 'utf8'));
    if (!attrs.action) continue;
    out.push({
      domain: attrs.domain,
      action: attrs.action,
      title: attrs.title || attrs.action,
      description: attrs.description || '',
      response: attrs.response || '',
      url: `/home-assistant/actions/${attrs.action}/`,
    });
  }
  out.sort((a, b) => (a.action < b.action ? -1 : 1));
  return out;
}

// 其它参考集合：conditions / triggers / template_functions / building_blocks / connectivity
const COLLECTIONS = {
  conditions: { dir: '_conditions', route: 'conditions', key: 'condition' },
  triggers: { dir: '_triggers', route: 'triggers', key: 'trigger' },
  template_functions: { dir: '_template_functions', route: 'template-functions', key: 'function_name' },
  building_blocks: { dir: '_building_blocks', route: 'building-blocks', key: 'building_block' },
  connectivity: { dir: '_connectivity', route: 'connectivity', key: 'connectivity' },
};

function loadCollection(name) {
  const spec = COLLECTIONS[name];
  if (!spec) return [];
  const dir = path.join(SRC, spec.dir);
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir)) {
    if (!e.endsWith('.markdown')) continue;
    const { attrs } = parseFm(fs.readFileSync(path.join(dir, e), 'utf8'));
    // 路由/文件名以源文件名为准（部分模板函数文件名与 function_name 属性不同，
    // 如 false_test.markdown 的 function_name 是 false）
    const slug = e.replace(/\.markdown$/, '');
    const key = attrs[spec.key] || slug;
    out.push({
      ...attrs,
      [spec.key]: key,
      slug,
      title: attrs.title || key,
      description: attrs.description || '',
      category: attrs.category || '',
      url: `/home-assistant/${spec.route}/${slug}/`,
    });
  }
  out.sort((a, b) => (a[spec.key] < b[spec.key] ? -1 : 1));
  return out;
}

function loadCollections() {
  const out = {};
  for (const name of Object.keys(COLLECTIONS)) out[name] = loadCollection(name);
  return out;
}

const DISCOVERY_KEYS = {
  dhcp: 'ha_dhcp', ssdp: 'ha_ssdp', zeroconf: 'ha_zeroconf',
  homekit: 'ha_homekit', mqtt: 'ha_mqtt', bluetooth: 'ha_bluetooth',
};

// 集成 fm：fork fm + _data/integrations/<domain>.json 合并（对齐目标站键）
function buildIntegrationFm(attrs, json, prevTitle) {
  const domain = attrs.ha_domain || (json && json.domain) || '';
  const j = json || {};
  const out = {};
  out.title = attrs.title || j.name || prevTitle || domain;
  const DROP = new Set(['title', 'description', 'layout', 'permalink', 'redirect_from',
    'redirect_to', 'comments', 'og_image', 'ha_category']);
  for (const [k, v] of Object.entries(attrs)) {
    if (!DROP.has(k)) out[k] = v;
  }
  if (j.integration_type) out.ha_integration_type = j.integration_type;
  if (j.supported_by) {
    out.ha_supporting_domain = j.supported_by;
    const sj = loadJson(path.join(INTEG_DIR, `${j.supported_by}.json`));
    if (sj) out.ha_supporting_integration = sj.name;
  }
  const cats = (j.categories || []).map(categoryLabel).filter(Boolean);
  if (cats.length) out.ha_category = cats;
  else if (typeof attrs.ha_category === 'string') out.ha_category = [attrs.ha_category];
  else if (Array.isArray(attrs.ha_category) && attrs.ha_category.length
    && !String(attrs.ha_category[0]).includes('.')) out.ha_category = attrs.ha_category;
  if (j.iot_class) out.ha_iot_class = IOT_LABELS[j.iot_class] || j.iot_class;
  else if (attrs.ha_iot_class) out.ha_iot_class = attrs.ha_iot_class;
  if (attrs.ha_release) out.ha_release = attrs.ha_release;
  else if (j.version) out.ha_release = j.version;
  if (j.quality_scale) out.ha_quality_scale = j.quality_scale;
  if (j.config_flow != null) out.ha_config_flow = j.config_flow;
  if (j.codeowners) out.ha_codeowners = j.codeowners;
  for (const [jk, fmKey] of Object.entries(DISCOVERY_KEYS)) {
    if (j[jk] != null) out[fmKey] = true;
  }
  if (j.platforms) out.ha_platforms = j.platforms;
  else if (attrs.ha_platforms) out.ha_platforms = attrs.ha_platforms;
  if (domain) out.ha_domain = domain;
  return out;
}

// 普通页面/post 的 fm
function buildPageFm(attrs, kind) {
  if (kind === 'post') {
    const out = {};
    if (attrs.title) out.title = attrs.title;
    if (attrs.description) out.description = attrs.description;
    return out;
  }
  const DROP = new Set(['layout', 'permalink', 'redirect_from', 'redirect_to', 'comments',
    'og_image', 'taxonomy', 'contributors', 'ha_category', 'date', 'date_formatted',
    'author', 'author_twitter']);
  const out = {};
  for (const [k, v] of Object.entries(attrs)) {
    if (!DROP.has(k)) out[k] = v;
  }
  return out;
}

// 渲染上下文（fm 已合并后调用）
function buildPageCtx(fm, json) {
  const page = { ...(json || {}), ...fm, title: fm.title };
  return { page, include: {}, vars: {} };
}

// 极简 YAML 子集解析：足够 _data/glossary.yml（- term: / definition: / link: / aliases:）
function decodeYamlString(s) {
  return s.replace(/\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)/g, (m, c) => {
    switch (c) {
      case 'n': return '\n';
      case 't': return '\t';
      case '"': return '"';
      case '\\': return '\\';
      case '/': return '/';
      case ' ': return ' ';
      case '0': return '\0';
      default: return c;
    }
  });
}

function yamlVal(v) {
  let s = String(v).trim();
  if (s.length >= 2 && (s[0] === '"' || s[0] === "'") && s[s.length - 1] === s[0]) {
    const q = s[0];
    s = s.slice(1, -1);
    s = q === '"' ? decodeYamlString(s) : s.replace(/''/g, "'");
  }
  return s;
}

// 把跨行的引号标量合并成一行（YAML 双引号折叠：行尾 \ 直接续接，否则折为空格）
function mergeQuotedLines(text) {
  const lines = text.split(/\r?\n/);
  const out = [];
  const findClose = (s, q, from) => {
    let k = from;
    while (k < s.length) {
      if (q === '"' && s[k] === '\\') { k += 2; continue; }
      if (q === "'" && s[k] === "'" && s[k + 1] === "'") { k += 2; continue; }
      if (s[k] === q) return k;
      k++;
    }
    return -1;
  };
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    const m = line.match(/^(\s*)([\w]+):\s*(["'])/);
    if (!m) { out.push(line); continue; }
    const q = m[3];
    const from = m[0].length;
    while (findClose(line, q, from) < 0 && i + 1 < lines.length) {
      const prev = line;
      const next = lines[++i].trim();
      line = prev.endsWith('\\') ? prev.slice(0, -1) + next : `${prev} ${next}`;
    }
    out.push(line);
  }
  return out;
}

function parseSimpleYaml(text) {
  const entries = [];
  let cur = null;
  let curKey = null;
  for (const raw of mergeQuotedLines(text)) {
    if (/^\s*#/.test(raw) || raw.trim() === '') continue;
    const item = raw.match(/^-\s+(\w+):\s*(.*)$/);
    if (item) {
      cur = { [item[1]]: yamlVal(item[2]) };
      entries.push(cur);
      curKey = item[1];
      continue;
    }
    if (!cur) continue;
    const kv = raw.match(/^(\s+)(\w+):\s*(.*)$/);
    if (kv && kv[1].length >= 2) {
      curKey = kv[2];
      if (kv[3] === '') cur[curKey] = [];
      else cur[curKey] = yamlVal(kv[3]);
      continue;
    }
    const list = raw.match(/^\s+-\s+(.*)$/);
    if (list && Array.isArray(cur[curKey])) cur[curKey].push(yamlVal(list[1]));
    else if (curKey && typeof cur[curKey] === 'string' && raw.startsWith('  ')) {
      cur[curKey] += ` ${raw.trim()}`; // 续行折叠
    }
  }
  return entries;
}

// site.integrations：实体域页面循环用
function loadIntegrationsList() {
  const out = [];
  if (!fs.existsSync(INTEG_DIR)) return out;
  for (const e of fs.readdirSync(INTEG_DIR)) {
    if (!e.endsWith('.json')) continue;
    const j = loadJson(path.join(INTEG_DIR, e));
    if (!j) continue;
    out.push({
      title: j.name || e.replace('.json', ''),
      ha_domain: j.domain || e.replace('.json', ''),
      ha_integration_type: j.integration_type || '',
    });
  }
  out.sort((a, b) => (a.ha_domain < b.ha_domain ? -1 : 1));
  return out;
}

function loadSiteData() {
  const glossary = parseSimpleYaml(fs.readFileSync(path.join(SRC, '_data', 'glossary.yml'), 'utf8'));
  return { glossary, integrations: loadIntegrationsList() };
}

module.exports = {
  loadJson, INTEG_DIR, categoryLabel, loadActions, loadCollection, loadCollections,
  buildIntegrationFm, buildPageFm, buildPageCtx,
  parseSimpleYaml, loadIntegrationsList, loadSiteData,
};
