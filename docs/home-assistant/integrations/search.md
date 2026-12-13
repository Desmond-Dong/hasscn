---
title: Search
ha_release: 0.105
ha_domain: search
ha_integration_type: system
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: Home Assistant 的内部搜索模块。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Search

**Search** 集成 是 Home Assistant Core 内部使用的集成（integration）。

Home Assistant 中存储的所有数据都是相互关联的，构成一个图（graph）。
这意味着它可以作为图来进行搜索。

该集成允许 Home Assistant 内部搜索事物之间的关系，例如区域、设备、实体、配置条目、
[场景](/home-assistant/integrations/scene/)、[脚本](/home-assistant/integrations/script/) 和 [自动化](/home-assistant/docs/automation/)。

目前这些关系显示在 more info dialogs 的“相关”选项卡中，以及设备信息页面上。

搜索集成会随 Home Assistant 前端自动加载，无需单独配置。
