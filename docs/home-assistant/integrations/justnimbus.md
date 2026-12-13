---
title: JustNimbus
ha_release: 2022.9
ha_domain: justnimbus
ha_integration_type: device
ha_category:
  - Water
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@kvanzuijlen'
ha_platforms:
  - sensor
description: 在 Home Assistant 中配置 JustNimbus 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# JustNimbus

**JustNimbus** 集成 会查询 JustNimbus 网页仪表盘所使用的 JustNimbus API。
该集成允许您收集并保存数据，以获取水袋（water bag）使用情况的历史概览。

## 前提条件

要配置并使用此集成，您需要拥有一个 [JustNimbus 水袋](https://justnimbus.com/regenwatersysteem/)（荷兰语），并且需要订阅网页仪表盘功能。在此配置中，您需要从 URL 中获取客户端 ID 和邮政编码。例如：`https://dashboard.justnimbus.com/user/view.php?system=<client_id>&zip=<zip_code>`。如需更多帮助，请参阅 [JustNimbus 帮助页面](https://dashboard.justnimbus.com/user/view.php)。

## 配置

要将 JustNimbus device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=justnimbus)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=justnimbus) 按钮。

- 搜索 **JustNimbus** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器类型

配置完成后，该集成将为每个已配置的客户端 ID 创建七个传感器：

- 水泵压力，单位为 `bar`
- 水泵类型，`text`
- 蓄水箱温度，单位为 `°C`
- 蓄水箱内容量，单位为 `L`（升）
- 蓄水箱容量，单位为 `L`（升）
- 节约用水量，单位为 `L`（升）
- 用水量，单位为 `L`（升）
