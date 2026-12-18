> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 面板视图

面板视图必须恰好包含一张卡片。这张卡片会以全宽渲染。

<p class='img'>
<img src='/home-assistant/images/dashboards/panel_view.png' alt='面板视图的截图'>
面板视图的截图。
</p>

此视图不支持徽章。

此视图适合使用诸如[地图](/home-assistant/dashboards/map/index.md)、[水平堆叠](/home-assistant/dashboards/horizontal-stack/index.md)、[垂直堆叠](/home-assistant/dashboards/vertical-stack/index.md)、[图片元素](/home-assistant/dashboards/picture-elements/index.md)或[图片概览](/home-assistant/dashboards/picture-glance/index.md)等卡片时使用。

```yaml
type:
  required: true
  description: "`panel`"
  type: string
```
