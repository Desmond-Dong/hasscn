import * as fs from 'node:fs';
import * as path from 'node:path';
import type { RspressPlugin } from '@rspress/core';

/**
 * 自定义插件：构建后处理所有 HTML 文件
 * 1. 注入 51.la 统计代码到 head 部分
 * 2. 将全局写死的 og:url 替换为每页真实地址，并补充 canonical link
 */
export function analyticsPlugin(): RspressPlugin {
  return {
    name: 'analytics-plugin',

    // 在构建完成后处理 HTML 文件
    afterBuild: async (config) => {
      const outDir = config.outDir || path.join(process.cwd(), 'doc_build');

      if (!fs.existsSync(outDir)) {
        console.log(
          `- Skip analytics injection, output directory not found: ${outDir}`,
        );
        return;
      }

      // 51.la 统计代码
      const analyticsCode = `
<script charset="UTF-8" id="LA_COLLECT" src="//sdk.51.la/js-sdk-pro.min.js"></script>
<script>LA.init({id:"3MhQABjxy4RZQ6Ig",ck:"3MhQABjxy4RZQ6Ig"})</script>`;

      // 站点根地址（与 sitemap.siteUrl 保持一致）
      const siteUrl = (
        (config.sitemap && typeof config.sitemap === 'object'
          ? config.sitemap.siteUrl
          : undefined) || 'https://www.hasscn.top'
      ).replace(/\/+$/, '');

      // 由 HTML 文件相对路径推导页面 URL（与 rspress 的 routePath2HtmlFileName 规则一致）
      function pageUrlOf(relPath: string): string {
        const normalized = relPath.split(path.sep).join('/');
        if (normalized === 'index.html') return `${siteUrl}/`;
        if (normalized.endsWith('/index.html')) {
          return `${siteUrl}/${normalized.slice(0, -'index.html'.length)}`;
        }
        return `${siteUrl}/${normalized}`;
      }

      // 递归查找所有 HTML 文件
      function processDirectory(dir: string) {
        const entries = fs.readdirSync(dir, { withFileTypes: true });

        for (const entry of entries) {
          const fullPath = path.join(dir, entry.name);

          if (entry.isDirectory()) {
            processDirectory(fullPath);
          } else if (entry.name.endsWith('.html')) {
            let content = fs.readFileSync(fullPath, 'utf-8');
            let changed = false;

            // 在 </head> 前插入统计代码
            if (
              content.includes('</head>') &&
              !content.includes('LA_COLLECT')
            ) {
              content = content.replace('</head>', `${analyticsCode}\n</head>`);
              changed = true;
            }

            // og:url：全局配置写死为站点根，替换为每页真实地址
            const pageUrl = pageUrlOf(path.relative(outDir, fullPath));
            const ogUrlTag = `<meta property="og:url" content="${pageUrl}"/>`;
            if (/<meta property="og:url" content="[^"]*"\s*\/?>/.test(content)) {
              content = content.replace(
                /<meta property="og:url" content="[^"]*"\s*\/?>/,
                ogUrlTag,
              );
              changed = true;
            }

            // canonical：每页声明规范地址，避免搜索引擎收录歧义
            if (content.includes('</head>') && !content.includes('rel="canonical"')) {
              content = content.replace(
                '</head>',
                `<link rel="canonical" href="${pageUrl}" />\n</head>`,
              );
              changed = true;
            }

            if (changed) {
              fs.writeFileSync(fullPath, content, 'utf-8');
              console.log(`✓ Injected analytics into: ${fullPath}`);
            }
          }
        }
      }

      processDirectory(outDir);
      console.log('✓ Analytics injection complete');
    },
  };
}
