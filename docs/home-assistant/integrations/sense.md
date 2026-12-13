---
title: Sense
ha_release: 0.82
ha_domain: sense
ha_integration_type: hub
ha_category:
  - Meters & monitoring
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@kbickar'
ha_platforms:
  - binary_sensor
  - sensor
description: 将 Sense 集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Sense

将您的 [Sense](https://sense.com) 电表信息集成到 Home Assistant 中。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器
- 传感器

## 配置

要将 Sense hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sense)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sense) 按钮。

- 搜索 **Sense** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

系统会为用电量和发电量添加传感器：

- 实时传感器：每 60 秒更新一次。
  - 用电量：当前实际用电功率（瓦特）。
  - 发电量：当前实际发电功率（瓦特）。
- 趋势传感器：提供每日、每周、每月和每年尺度的数据。每 5 分钟更新一次。
  - 用电量：用电量（kWh）。
  - 发电量：发电量（kWh）。
  - 输出电网：输出到电网的电量（kWh）。
  - 输入电网：从电网输入的电量（kWh）。
  - 净发电量：衡量太阳能总发电量与用电量的对比。
  - 净发电量百分比：以百分比表示的净发电量。
  - 太阳能供电百分比：直接由太阳能供电的用电量百分比。

系统会为您的 Sense 监视器检测到的每个设备创建二进制传感器，以显示其电源状态。

系统会为您的 Sense 监视器检测到的每个设备创建传感器，以显示其用电功率（瓦特）。

:::note
[Emulated Kasa](/home-assistant/integrations/emulated_kasa) 集成可通过模拟 TP-Link Kasa 智能插座，将 Home Assistant 中的设备暴露给 Sense Monitor。
:::
