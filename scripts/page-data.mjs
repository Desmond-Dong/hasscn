// 客户端页面元数据（virtual-page-data）shim。
//
// Rspress 默认把全站每个页面的 title / toc / frontmatter / description 内嵌进
// 客户端入口包；以本站 4338 个页面计约 4.6MB。本站：
//   - 内置搜索已关闭（使用 Algolia DocSearch）
//   - 自定义主题不使用 usePages
// 运行时 initPageData 实际只依赖 routePath / lang / version，而这三项在
// virtual-routes 路由表里已经有了，因此直接从路由表派生，避免重复打包。
// `virtual-routes` 是 Rspress 构建期生成的虚拟模块，由 Rsbuild alias 解析。
import { routes } from 'virtual-routes';

export const pageData = {
  pages: routes
    .filter((route) => typeof route.path === 'string')
    .map(({ path, lang, version }) => ({
      routePath: path,
      lang,
      version,
    })),
};

// 内置搜索索引已由本插件通过 modifySearchIndexData 全站排除，无需 hash 表。
export const searchIndexHash = {};
