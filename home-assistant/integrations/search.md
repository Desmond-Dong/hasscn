> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Search

**Search** 集成 是 Home Assistant Core 内部使用的集成（integration）。

Home Assistant 中存储的所有数据都是相互关联的，构成一个图（graph）。
这意味着它可以作为图来进行搜索。

该集成允许 Home Assistant 内部搜索事物之间的关系，例如区域、设备、实体、配置条目、
[场景](/home-assistant/integrations/scene/index.md)、[脚本](/home-assistant/integrations/script/index.md) 和 [自动化](/home-assistant/docs/automation/index.md)。

目前这些关系显示在 more info dialogs 的“相关”选项卡中，以及设备信息页面上。

搜索集成会随 Home Assistant 前端自动加载，无需单独配置。
