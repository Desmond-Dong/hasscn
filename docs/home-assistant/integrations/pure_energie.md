---
title: Pure Energie
ha_release: 2022.3
ha_domain: pure_energie
ha_integration_type: device
ha_category:
  - Meters & monitoring
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@klaasnicolaas'
ha_platforms:
  - diagnostics
  - sensor
description: 如何在 Home Assistant 中集成 Pure Energie 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Pure Energie

**Pure Energie** 集成 集成将 [Pure Energie Monitor](https://pure-energie.nl/kennisbank/pure-energie-meter/)
设备与 Home Assistant 集成。

Pure Energie 电表是一款产品，可让您通过串口（P1）读取智能电表的数据，例如您的能耗和电力流向。

:::note
Pure Energie 的产品是 Net2Grid 的白标产品，其他白标产品也可能通过 zeroconf 发现并与此集成配合使用。
:::

## 配置

要将 Pure Energie device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pure_energie)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=pure_energie) 按钮。

- 搜索 **Pure Energie** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### SmartBridge

读取您的能耗/发电量读数，并查看当前的电力流向。

- 电力流向（W）
- 能耗（kWh）
- 发电量（kWh）
