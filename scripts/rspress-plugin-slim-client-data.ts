import * as path from 'node:path';
import type { RspressPlugin } from '@rspress/core';

const PAGE_DATA_SHIM = path.join(__dirname, 'page-data.mjs');

/**
 * 构建期瘦身插件，全部基于官方扩展点（Rspress Plugin + Rsbuild 配置），
 * 不包含任何构建后删除/改写产物的步骤。
 *
 * 1. 用 shim 替换 virtual-page-data：只从 virtual-routes 派生 routePath/lang/version，
 *    去掉重复的 title/toc/frontmatter/description。Rspress 默认的
 *    `builderConfig.resolve.alias` 会被内部 pluginVirtualModule 的 alias 覆盖，
 *    因此必须在插件链更靠后的 modifyBundlerChain 中设置才生效。
 * 2. 用 Rsbuild splitChunks 把路由表（含 shim 依赖）拆成独立 chunk，
 *    让 index.*.js 只保留运行时框架代码。
 * 3. modifySearchIndexData：全站页面标记为不进内置搜索索引。本站搜索使用
 *    Algolia，这样构建期就不会生成 search_index*.json，无需构建后再删除。
 */
export function slimClientDataPlugin(): RspressPlugin {
  return {
    name: 'hasscn:slim-client-data',
    builderConfig: {
      plugins: [
        {
          name: 'hasscn:slim-client-data:page-data-shim',
          setup(api: any) {
            api.modifyBundlerChain((chain: any) => {
              chain.resolve.alias.set('virtual-page-data', PAGE_DATA_SHIM);
            });
          },
        },
      ],
      splitChunks: {
        cacheGroups: {
          routeTable: {
            chunks: 'all',
            enforce: true,
            name: 'route-table',
            test: /virtual-(routes|page-data)|page-data\.mjs/,
          },
        },
      },
    },
    modifySearchIndexData(pages) {
      for (const page of pages) {
        page.frontmatter = { ...(page.frontmatter || {}), search: false };
      }
    },
  } as RspressPlugin;
}
