// 渲染后文本归一：术语括注去重 + 中英文之间补空格
// 供 run.cjs 与校验脚本共用，保证“干净渲染”与目标页一致

function collapseGloss(text) {
  return String(text).replace(/([\u4e00-\u9fff]{1,8})（\1）/g, '$1');
}

// 围栏语言归一：上游自定义/非 Shiki 语言映射到构建期可用的高亮语言
const FENCE_LANG = {
  signature: 'python',
  hass: 'text',
  log: 'text',
  promql: 'text',
  conf: 'ini',
  jinja2: 'jinja',
  txt: 'text',
  kql: 'kql',
  yaml: 'yaml',
  json: 'json',
};

function normalizeFenceLang(text) {
  return String(text).replace(/^(\s*)```([A-Za-z0-9_+.-]+)/gm, (m, indent, lang) => {
    const mapped = FENCE_LANG[lang.toLowerCase()];
    return mapped ? `${indent}\`\`\`${mapped}` : m;
  });
}

function spaceCjkLatin(text) {
  const keep = [];
  const codes = [];
  const urls = [];
  const keepTok = (m) => `\u0001${keep.push(m) - 1}\u0001`;
  const codeTok = (m) => `\u0002${codes.push(m) - 1}\u0002`;
  const urlTok = (m) => `\u0003${urls.push(m) - 1}\u0003`;
  // 顺序：围栏代码 → 行内代码 → 链接目标/HTML（不补空格）→ URL（补空格）
  let masked = text.replace(/```[\s\S]*?```/g, keepTok);
  masked = masked.replace(/`[^`\n]*`/g, codeTok);
  masked = masked.replace(/\]\([^)\n]*\)|<[A-Za-z/!][^>\n]*>/g, keepTok);
  masked = masked.replace(
    /https?:\/\/[^\s)\u0000-\u001f]+|\b[a-z0-9][a-z0-9.-]*\.[a-z]{2,}(?:\/[^\s)\u0000-\u001f]*)?/g,
    urlTok,
  );
  let out = masked
    .replace(/([\u4e00-\u9fff])([A-Za-z]{2,})/g, '$1 $2')
    .replace(/([A-Za-z]{2,})([\u4e00-\u9fff])/g, '$1 $2');
  // 行内代码 / URL 占位符两侧与中文之间补空格
  out = out
    .replace(/([\u4e00-\u9fff])(\u0002\d+\u0002|\u0003\d+\u0003)/g, '$1 $2')
    .replace(/(\u0002\d+\u0002|\u0003\d+\u0003)([\u4e00-\u9fff])/g, '$1 $2');
  // 先还原外层占位符（其中可能包含行内代码占位符），最后还原行内代码
  out = out
    .replace(/\u0001(\d+)\u0001/g, (_, i) => keep[Number(i)])
    .replace(/\u0003(\d+)\u0003/g, (_, i) => urls[Number(i)])
    .replace(/\u0002(\d+)\u0002/g, (_, i) => codes[Number(i)]);
  return out;
}

module.exports = { collapseGloss, spaceCjkLatin, normalizeFenceLang };
