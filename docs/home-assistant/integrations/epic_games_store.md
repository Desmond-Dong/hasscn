---
title: Epic Games Store
ha_release: 2024.5
ha_domain: epic_games_store
ha_integration_type: service
ha_category:
  - Gaming
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@Quentame'
ha_platforms:
  - calendar
description: 如何将 Epic Games Store 服务集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Epic Games Store

**Epic Games Store** 集成 将 [Epic Games Store](https://store.epicgames.com/) 服务集成到 Home Assistant 中。

该集成会添加 日历，用于关注[折扣与免费游戏](https://store.epicgames.com/free-games)。

## 配置

要将 Epic Games Store service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=epic_games_store)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=epic_games_store) 按钮。

- 搜索 **Epic Games Store** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 日历

将会创建以下 日历：

|实体|描述|
|------|-----------|
|`epic_games_store_discount_games`|当前及即将到来的游戏折扣，每个游戏一个日历事件|
|`epic_games_store_free_games`|本周及下周的免费游戏，每个游戏一个日历事件|

### 视频教程

本视频教程讲解了如何使用自定义模板传感器在您的仪表盘上显示 Epic Games Store 的两款免费游戏。

<lite-youtube videoid="fwpdi-Ua46A" videotitle="Get FREE GAMES with Home Assistant!" posterquality="maxresdefault"></lite-youtube>
