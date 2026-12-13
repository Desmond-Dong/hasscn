// 兼容上游文档的自定义围栏语言。
//
// 背景：Rspress 2.2（Shiki 4）在 lazy 模式下按围栏语言名直接 loadLanguage()，
// shiki.langAlias 不参与惰性加载，导致 ```signature 等别名语言构建失败。
// 这里在 mdast 阶段直接把语言改写成 Shiki 内置语言；无法识别的语言统一回退
// 为纯文本，避免上游文档同步进新语言后再次中断构建。
import { bundledLanguages } from 'shiki';

// 上游 Home Assistant 文档使用的自定义围栏语言 → Shiki 内置语言
const LANG_ALIAS: Record<string, string> = {
  signature: 'python',
  hass: 'text',
  promql: 'text',
  conf: 'ini',
  jinja2: 'jinja',
  KQL: 'kusto',
  YAML: 'yaml',
  JSON: 'json',
};

const SPECIAL_LANGS = new Set(['text', 'txt', 'plain', 'plaintext', 'ansi']);

function isKnownLang(lang: string): boolean {
  if (SPECIAL_LANGS.has(lang)) return true;
  return Object.prototype.hasOwnProperty.call(bundledLanguages, lang);
}

function walk(node: any, visit: (node: any) => void): void {
  if (!node || typeof node !== 'object') return;
  visit(node);
  if (Array.isArray(node.children)) {
    for (const child of node.children) walk(child, visit);
  }
}

export default function remarkFenceLang() {
  return (tree: any) => {
    walk(tree, (node) => {
      if (node.type !== 'code' || typeof node.lang !== 'string') return;

      const raw: string = node.lang;
      const lower = raw.toLowerCase();
      const next = LANG_ALIAS[raw] ?? LANG_ALIAS[lower] ?? raw;

      node.lang = isKnownLang(next) ? next : 'text';
    });
  };
}
