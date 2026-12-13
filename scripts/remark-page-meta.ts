// 把 frontmatter.description 带入 Rspress 的页面 meta。
//
// 背景：客户端 pageData 已通过 scripts/page-data.mjs 精简，只保留
// routePath/lang/version（标题、目录、frontmatter 会随按需加载的 MDX 模块下发）。
// 但 Layout 生成 <meta name="description"> 时读取 page.description，而默认的
// MDX page meta 不包含 description，会导致所有文档页退化为站点描述。
// 这里在 mdast 阶段把 frontmatter.description 写进 pageMeta，保持每页独立描述。
export default function remarkPageMeta() {
  const data = (this as any).data();
  return (_tree: any) => {
    const pageMeta = data.pageMeta;
    if (!pageMeta) return;

    const description = pageMeta.frontmatter?.description;
    if (description) {
      pageMeta.description = description;
    }
  };
}
