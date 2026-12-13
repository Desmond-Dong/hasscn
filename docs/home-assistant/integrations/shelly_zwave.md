---
title: Shelly Z-Wave
ha_release: 2025.6
ha_iot_class: Local Push
ha_categories:
  - plugs_switches
  - energy.meters_monitoring
ha_domain: shelly
ha_integration_type: device
ha_platforms:
  - binary_sensor
  - button
  - camera
  - climate
  - cover
  - diagnostics
  - event
  - fan
  - infrared
  - light
  - media_player
  - number
  - select
  - sensor
  - switch
  - text
  - update
  - valve
works_with:
  - zwave
ha_iot_standard: zwave
ha_brand: true
ha_category:
  - Plugs & switches
  - Bulbs & lamps
  - Meters & monitoring
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@bieniu'
  - '@thecode'
  - '@chemelli74'
  - '@bdraco'
description: 使用 Z-Wave 集成连接并控制您的 Shelly Z-Wave 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Shelly Z-Wave

[Shelly](https://shelly.com) Z-Wave 设备可在本地工作，并与 Home Assistant 中的 Z-Wave 集成无缝协作（需要 Z-Wave 适配器）。由于所有连接均在本地进行，状态更新和设备控制都能在 Home Assistant 中即时完成。

[![Open **Add device** in your Home Assistant instance.](https://my.home-assistant.io/badges/add_zwave_device.svg)](https://my.home-assistant.io/redirect/add_zwave_device/?domain=shelly)

[了解更多关于 Home Assistant 中 Z-Wave 的信息。](/home-assistant/integrations/zwave_js/)

## 支持 Home Assistant 的认证设备
