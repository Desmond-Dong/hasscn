---
title: Ambient Weather Station
ha_release: 0.85
ha_domain: ambient_station
ha_integration_type: hub
ha_category:
  - Weather & alerts
  - Temperature & humidity
ha_iot_class: Cloud Push
ha_config_flow: true
ha_codeowners:
  - '@bachya'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 如何在 Home Assistant 中集成 Ambient Weather 气象站。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Ambient Weather Station

**Ambient Weather Station** 集成 通过 [Ambient Weather](https://ambientweather.net) 的个人气象站获取本地天气信息。

## 前提条件

使用此 集成 需要 Application Key 和 API Key。要生成这两者，只需使用 [你的 Ambient Weather 仪表板](https://dashboard.ambientweather.net) 的个人资料部分。

## 配置

要将 Ambient Weather Station hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ambient_station)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ambient_station) 按钮。

- 搜索 **Ambient Weather Station** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 本地 API 选项

此集成通过 Ambient Weather Cloud 与 Ambient Weather PWS 设备通信。希望使用本地选项的用户可以在 `ambient_weather` 模式下使用 [`ecowitt2mqtt`](https://github.com/bachya/ecowitt2mqtt#input-data-formats)（它支持 [MQTT 发现](/home-assistant/integrations/mqtt/#mqtt-discovery)）。

另一种选择是探索 [Ecowitt](https://www.ecowitt.com) 系列设备，它们支持内置的 [Ecowitt](/home-assistant/integrations/ecowitt/) 集成。
