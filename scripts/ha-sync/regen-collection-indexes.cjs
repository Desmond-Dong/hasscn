// 生成参考集合落地页：actions / conditions / triggers / template-functions /
// building-blocks / connectivity（按域名或分类分组的完整清单，替代上游的 JS 搜索页）
const fs = require('fs');
const path = require('path');
const { SRC, TGT, parseFm } = require('./sections.cjs');

// 解析 `_data/*.yml` 中的对象列表（- key: ... / label: ... / description: ...）
function parseListYaml(file) {
  const text = fs.readFileSync(file, 'utf8');
  const out = [];
  let cur = null;
  for (const raw of text.split(/\r?\n/)) {
    if (/^\s*#/.test(raw) || !raw.trim()) continue;
    const head = raw.match(/^-\s+key:\s*(.*)$/);
    if (head) {
      cur = { key: head[1].trim().replace(/^["']|["']$/g, '') };
      out.push(cur);
      continue;
    }
    const kv = cur && raw.match(/^\s+(\w+):\s*(.*)$/);
    if (kv) cur[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '');
  }
  return out;
}

function loadCollection(dir, keyField) {
  const out = [];
  const full = path.join(SRC, dir);
  for (const e of fs.readdirSync(full)) {
    if (!e.endsWith('.markdown')) continue;
    const { attrs } = parseFm(fs.readFileSync(path.join(full, e), 'utf8'));
    // 路由以源文件名为准（function_name 可能与文件名不同）
    const slug = e.replace(/\.markdown$/, '');
    out.push({
      slug,
      title: attrs.title || slug,
      description: attrs.description || '',
      domain: attrs.domain || '',
      category: attrs.category || '',
    });
  }
  return out;
}

function groupBy(list, field) {
  const map = new Map();
  for (const x of list) {
    const k = x[field] || 'other';
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(x);
  }
  return map;
}

function orderedKeys(groups, lookup) {
  const keys = [];
  for (const item of lookup) if (groups.has(item.key)) keys.push(item.key);
  for (const k of [...groups.keys()].sort()) if (!keys.includes(k)) keys.push(k);
  return keys;
}

function writeIndex(targetFile, title, description, intro, sections) {
  const body = [];
  body.push(`# ${title}`, '', intro.trim(), '', '## 完整清单', '');
  for (const s of sections) {
    body.push(`### ${s.heading}`, '');
    if (s.note) body.push(s.note.trim(), '');
    body.push(...s.items, '');
  }
  const content = `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\nsearch: false\n---\n\n${body.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
  const out = path.join(TGT, targetFile);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, content, 'utf8');
  console.log(`${targetFile}: ${sections.reduce((n, s) => n + s.items.length, 0)} 条`);
}

const docSuffix = ' 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。';

// —— 动作 ——
{
  const list = loadCollection('_actions', 'action');
  const lookup = parseListYaml(path.join(SRC, '_data', 'action_domains.yml'));
  const groups = groupBy(list, 'domain');
  const sections = orderedKeys(groups, lookup).map((key) => {
    const meta = lookup.find((x) => x.key === key) || {};
    const items = groups.get(key).sort((a, b) => a.slug.localeCompare(b.slug));
    return {
      heading: `${meta.label || key}（\`${key}\`）`,
      note: meta.description || '',
      items: items.map((x) => `- [${x.title}](/home-assistant/actions/${x.slug}/)：${x.description}`),
    };
  });
  writeIndex(
    'actions/index.md',
    '可用动作列表',
    'Home Assistant 中所有可用动作的参考，按集成分组。' + docSuffix,
    '动作是 Home Assistant 可以为您做的事情，例如打开灯、设置恒温器、播放音乐或重启系统。自动化与脚本会按顺序运行一系列动作。\n\n请按集成浏览下方清单，或使用站内搜索按名称查找特定动作。每个动作都有独立页面，包含界面操作步骤、YAML 示例与完整字段参考。\n\n刚接触动作？请阅读[自动化中的动作](/home-assistant/docs/automation/action/)与[脚本](/home-assistant/docs/script/)，了解它们如何配合。',
    sections,
  );
}

// —— 条件 ——
{
  const list = loadCollection('_conditions', 'condition');
  const lookup = parseListYaml(path.join(SRC, '_data', 'condition_domains.yml'));
  const groups = groupBy(list, 'domain');
  const keys = orderedKeys(groups, lookup);
  const sections = keys.map((key) => {
    const meta = lookup.find((x) => x.key === key) || {};
    const items = groups.get(key).sort((a, b) => a.slug.localeCompare(b.slug));
    return {
      heading: `${meta.label || key}（\`${key}\`）`,
      note: meta.description || '',
      items: items.map((x) => `- [${x.title}](/home-assistant/conditions/${x.slug}/)：${x.description}`),
    };
  });
  writeIndex(
    'conditions/index.md',
    '可用条件列表',
    'Home Assistant 中所有可用条件的参考，按集成分组。' + docSuffix,
    '条件用于控制自动化是否继续运行。触发器响应后，Home Assistant 会检查每一个条件，只有全部条件都通过时才会运行动作。条件可以确保自动化只在应当运行时运行，例如仅在日落后调暗灯光，或仅在你在家时才发送通知。\n\n请按集成浏览下方清单，或使用站内搜索查找特定条件。每种条件都有独立页面，包含界面操作步骤、示例与完整字段参考。\n\n刚接触条件？请阅读[自动化中的条件](/home-assistant/docs/automation/condition/)，了解它与触发器和动作如何配合。',
    sections,
  );
}

// —— 触发器 ——
{
  const list = loadCollection('_triggers', 'trigger');
  const lookup = parseListYaml(path.join(SRC, '_data', 'trigger_domains.yml'));
  const groups = groupBy(list, 'domain');
  const sections = orderedKeys(groups, lookup).map((key) => {
    const meta = lookup.find((x) => x.key === key) || {};
    const items = groups.get(key).sort((a, b) => a.slug.localeCompare(b.slug));
    return {
      heading: `${meta.label || key}（\`${key}\`）`,
      note: meta.description || '',
      items: items.map((x) => `- [${x.title}](/home-assistant/triggers/${x.slug}/)：${x.description}`),
    };
  });
  writeIndex(
    'triggers/index.md',
    '可用触发器列表',
    'Home Assistant 中所有可用触发器的参考，按集成分组。' + docSuffix,
    '触发器是启动自动化的起点。它们会监视家中发生的事情，例如有人到家、温度变化或时间到达某个点，并在事件发生时触发自动化。\n\n请按集成浏览下方清单，或使用站内搜索查找特定触发器。每种触发器都有独立页面，包含界面操作步骤、示例与完整字段参考。\n\n刚接触触发器？请阅读[自动化中的触发器](/home-assistant/docs/automation/trigger/)，了解它们如何与条件和动作配合。',
    sections,
  );
}

// —— 模板函数 ——
{
  const list = loadCollection('_template_functions', 'function_name');
  const lookup = parseListYaml(path.join(SRC, '_data', 'template_function_categories.yml'));
  const groups = groupBy(list, 'category');
  const sections = orderedKeys(groups, lookup).map((key) => {
    const meta = lookup.find((x) => x.key === key) || {};
    const items = groups.get(key).sort((a, b) => a.title.localeCompare(b.title, 'zh-Hans-CN'));
    return {
      heading: `${meta.label || key}（\`${key}\`）`,
      note: meta.description || '',
      items: items.map((x) => `- [${x.title}](/home-assistant/template-functions/${x.slug}/)：${x.description}`),
    };
  });
  writeIndex(
    'template-functions/index.md',
    '模板函数',
    'Home Assistant 中所有可用模板函数、过滤器和测试的参考。' + docSuffix,
    'Home Assistant 通过许多自定义函数、过滤器和测试扩展了 [Jinja2 模板引擎](https://jinja.palletsprojects.com/en/latest/templates/)。每一项都有独立页面，包含详细说明、参数与实用示例。\n\n初次接触模板？请从[模板文档](/home-assistant/docs/templating/)开始学习基础知识。',
    sections,
  );
}

// —— 构建模块 ——
{
  const list = loadCollection('_building_blocks', 'building_block');
  const lookup = parseListYaml(path.join(SRC, '_data', 'building_block_categories.yml'));
  const groups = groupBy(list, 'category');
  const sections = orderedKeys(groups, lookup).map((key) => {
    const meta = lookup.find((x) => x.key === key) || {};
    const items = groups.get(key).sort((a, b) => a.title.localeCompare(b.title, 'zh-Hans-CN'));
    return {
      heading: `${meta.label || key}（\`${key}\`）`,
      note: meta.description || '',
      items: items.map((x) => `- [${x.title}](/home-assistant/building-blocks/${x.slug}/)：${x.description}`),
    };
  });
  writeIndex(
    'building-blocks/index.md',
    '构建模块列表',
    '可在自动化和脚本的动作中使用的构建模块参考。' + docSuffix,
    '构建块控制自动化或脚本中的步骤如何运行。例如，它们可以等待、重复步骤，或在步骤之间进行选择。在自动化编辑器中添加动作时，可以在**块**下找到它们。\n\n有关介绍，请参阅[自动化和脚本中的构建块](/home-assistant/docs/automation/building-blocks/)。',
    sections,
  );
}

// —— 连接方式 ——
{
  const list = loadCollection('_connectivity', 'connectivity').sort((a, b) => a.title.localeCompare(b.title, 'zh-Hans-CN'));
  writeIndex(
    'connectivity/index.md',
    '连接方式',
    'Home Assistant 如何连接到您的设备，例如通过串口线或 Bluetooth，以及每种连接方式所需的条件。' + docSuffix,
    'Home Assistant 通过不同的方式连接到您的设备。有些设备位于您的网络中，有些使用蓝牙等无线电技术，还有一些通过线缆连接。这些页面介绍每种连接类型：它是什么、需要什么，以及如何设置。',
    [{ heading: '连接类型', items: list.map((x) => `- [${x.title}](/home-assistant/connectivity/${x.slug}/)：${x.description}`) }],
  );
}
