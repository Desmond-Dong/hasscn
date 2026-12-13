// HA 文档同步：分区映射与 frontmatter 规则
// 源：home-assistant.io fork（已同步上游并汉化的工作区）
// 目标：docs/home-assistant（rspress 站点，约定见各分区 boilerplate）
const path = require('path');

const SITE_URL = 'https://www.hasscn.top';
const FORK = 'C:/Users/djhui/Downloads/home-assistant.io';
const SRC = path.join(FORK, 'source');
const TGT = path.join(__dirname, '..', '..', 'docs', 'home-assistant');

const SUFFIX_DOC =
  ' 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。';
const SUFFIX_BLOG =
  ' 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。';

// 源目录 → 目标目录（_docs 是 HA 文档章节的集合目录）
const SECTIONS = [
  { src: '_integrations', tgt: 'integrations', kind: 'integration', suffix: SUFFIX_DOC },
  // 仪表盘文档：卡片集合（_dashboards）+ 仪表盘说明页（dashboards/），二者共享 /dashboards/ 路由
  { src: '_dashboards', tgt: 'dashboards', kind: 'page', suffix: SUFFIX_DOC, also: ['dashboards'], skip: ['index'] },
  // 自动化参考集合：动作/条件/触发器/模板函数/构建模块
  { src: '_actions', tgt: 'actions', kind: 'page', suffix: SUFFIX_DOC },
  { src: '_conditions', tgt: 'conditions', kind: 'page', suffix: SUFFIX_DOC },
  { src: '_triggers', tgt: 'triggers', kind: 'page', suffix: SUFFIX_DOC },
  { src: '_template_functions', tgt: 'template-functions', kind: 'page', suffix: SUFFIX_DOC },
  { src: '_building_blocks', tgt: 'building-blocks', kind: 'page', suffix: SUFFIX_DOC },
  { src: '_connectivity', tgt: 'connectivity', kind: 'page', suffix: SUFFIX_DOC },
  { src: 'help', tgt: 'help', kind: 'page', suffix: SUFFIX_DOC },
  { src: 'tag', tgt: 'tag', kind: 'page', suffix: SUFFIX_DOC },
  { src: 'link', tgt: 'link', kind: 'page', suffix: SUFFIX_DOC },
  { src: '_faq', tgt: 'faq', kind: 'page', suffix: SUFFIX_DOC },
  { src: 'common-tasks', tgt: 'common-tasks', kind: 'page', suffix: SUFFIX_DOC },
  { src: 'more-info', tgt: 'more-info', kind: 'page', suffix: SUFFIX_DOC },
  { src: 'voice_control', tgt: 'voice_control', kind: 'page', suffix: SUFFIX_DOC },
  { src: 'getting-started', tgt: 'getting-started', kind: 'page', suffix: SUFFIX_DOC },
  { src: 'installation', tgt: 'installation', kind: 'page', suffix: SUFFIX_DOC },
  { src: 'developers', tgt: 'developers', kind: 'page', suffix: SUFFIX_DOC },
  { src: 'changelogs', tgt: 'changelogs', kind: 'page', suffix: SUFFIX_DOC, skip: ['index'] },
  { src: '_docs', tgt: 'docs', kind: 'page', suffix: SUFFIX_DOC },
  { src: '_posts', tgt: 'blog', kind: 'post', suffix: SUFFIX_BLOG },
];

// 解析 frontmatter（返回 attr 对象与正文）
function parseFm(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { attrs: {}, body: text };
  const body = text.slice(m[0].length);
  const attrs = {};
  let curKey = null;
  let curList = null;
  for (const line of m[1].split(/\r?\n/)) {
    if (/^\s*-\s+/.test(line) && curKey) {
      curList.push(line.replace(/^\s*-\s+/, '').trim());
      continue;
    }
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (kv) {
      curKey = kv[1];
      const v = kv[2].trim();
      if (v === '') {
        curList = [];
        attrs[curKey] = curList;
      } else {
        curList = null;
        let v = kv[2].trim();
        const q = v[0];
        if ((q === '"' || q === "'") && v.length >= 2 && v.endsWith(q)) {
          v = v.slice(1, -1);
          v = q === "'" ? v.replace(/''/g, "'") : v.replace(/\\"/g, '"');
        }
        attrs[curKey] = v;
      }
    } else if (curKey && line.trim() && curList) {
      // related 等嵌套结构的后续行，原样累积
      curList.push(line.trim());
    }
  }
  return { attrs, body };
}

// 序列化 YAML 标量：按需使用单引号，避免 @ & * 等保留字符、冒号/井号、
// 引号或换行导致 gray-matter 解析失败（例如 ha_codeowners 的 `- @user`）。
function yamlScalar(value) {
  const s = String(value).replace(/[\r\n\t]+/g, ' ');
  const quote = () => `'${s.replace(/'/g, "''")}'`;
  if (s === '' || /^\s|\s$/.test(s)) return quote();
  // 首字符为 YAML 指示符或保留字符
  if (/^[-?:,[\]{}#&*!|>'"%@`]/.test(s)) return quote();
  // 含 ": "、" #" 或控制字符
  if (/:(?:\s|$)/.test(s) || /\s#/.test(s) || /[\u0000-\u001f]/.test(s)) return quote();
  return s;
}

// 序列化 frontmatter（保持目标站既有键序约定）
function stringifyFm(attrs) {
  const lines = ['---'];
  for (const [k, v] of Object.entries(attrs)) {
    if (Array.isArray(v)) {
      if (!v.length) continue;
      lines.push(`${k}:`);
      for (const item of v) {
        const nested = String(item).match(/^([\w-]+):\s*(.*)$/);
        if (nested) lines.push(`  - ${nested[1]}: ${yamlScalar(nested[2])}`);
        else lines.push(`  - ${yamlScalar(item)}`);
      }
    } else if (typeof v === 'boolean') {
      // 布尔值按 YAML 原生输出（如 search: false），不能加引号
      lines.push(`${k}: ${v}`);
    } else {
      lines.push(`${k}: ${yamlScalar(v)}`);
    }
  }
  lines.push('---');
  return lines.join('\n');
}

// iot_class 下划线值 → 目标标题式标签
const IOT_LABELS = {
  assumed_state: 'Assumed State',
  calculated_state: 'Calculated State',
  cloud_polling: 'Cloud Polling',
  cloud_push: 'Cloud Push',
  local_polling: 'Local Polling',
  local_push: 'Local Push',
};

module.exports = {
  SITE_URL, FORK, SRC, TGT, SECTIONS,
  SUFFIX_DOC, SUFFIX_BLOG, IOT_LABELS,
  parseFm, stringifyFm,
};
