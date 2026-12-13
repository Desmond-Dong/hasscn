---
title: 智能家居大全
ha_release: 0.85
ha_domain: everything_smart_home
ha_integration_type: virtual
ha_supporting_domain: esphome
ha_supporting_integration: ESPHome
works_with:
  - local
ha_codeowners:
  - '''@jesserockz'''
  - '''@kbx81'''
  - '''@bdraco'''
  - '''@arturpragacz'''
ha_config_flow: true
ha_platforms:
  - alarm_control_panel
  - assist_satellite
  - binary_sensor
  - button
  - camera
  - climate
  - cover
  - date
  - datetime
  - diagnostics
  - event
  - fan
  - infrared
  - light
  - lock
  - media_player
  - number
  - radio_frequency
  - select
  - sensor
  - switch
  - text
  - time
  - update
  - valve
  - water_heater
ha_iot_class: Local Push
ha_dhcp: true
ha_zeroconf: true
description: 使用 ESPHome 集成连接并控制您的 Everything Smart Home 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 智能家居大全

[Everything Smart Home](https://everythingsmart.io/) 生产基于 ESPHome 构建的存在传感器，包括 Everything Presence Lite、Everything Presence One 和 Everything Presence Pro。

Everything Smart Home 设备可在本地工作，并与 Home Assistant 中的 [ESPHome](/home-assistant/integrations/esphome/) 集成无缝集成。由于所有连接均在本地完成，因此来自 Home Assistant 的状态更新和设备控制都能即时完成。

Home Assistant 对 智能家居大全 设备的支持由
[ESPHome](/home-assistant/integrations/esphome)
集成提供。

智能家居大全 设备要么是贴牌设备，要么是共享相同通信协议的设备，因此可以通过
[ESPHome](/home-assistant/integrations/esphome)
集成来使用它们。

## 配置

要将 智能家居大全 集成 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=esphome)

智能家居大全 可以被 Home Assistant 自动发现。如果发现了一个实例，
它将显示为 **已发现**。然后您就可以立即进行设置。

<details>
<summary>手动配置步骤</summary>

如果没有被自动发现，别担心！您可以设置一个
手动集成条目：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=esphome) 按钮。

- 搜索 **智能家居大全** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 使用信息

有关如何在 Home Assistant 中使用 智能家居大全 的更多文档，请参阅
[ESPHome 集成文档页面](/home-assistant/integrations/esphome)。

## 与 Home Assistant 认证设备兼容
