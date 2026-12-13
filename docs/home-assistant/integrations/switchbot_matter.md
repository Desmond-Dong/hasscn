---
title: SwitchBot Matter
ha_release: 2025.6
ha_iot_class: Local Push
ha_categories:
  - blinds_curtains
  - sensors
  - security_safety.locks_access
ha_domain: switchbot
ha_integration_type: device
works_with:
  - matter
ha_platforms:
  - binary_sensor
  - button
  - climate
  - cover
  - diagnostics
  - event
  - fan
  - humidifier
  - light
  - lock
  - number
  - select
  - sensor
  - switch
  - vacuum
ha_iot_standard: matter
ha_brand: true
ha_category:
  - Sensors
  - Blinds & curtains
  - Plugs & switches
ha_quality_scale: gold
ha_config_flow: true
ha_codeowners:
  - '@danielhiversen'
  - '@RenierM26'
  - '@murtas'
  - '@Eloston'
  - '@dsypniewski'
  - '@zerzhang'
description: 使用 Matter 集成连接并控制您的 SwitchBot Matter 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SwitchBot Matter

[SwitchBot Matter](https://www.switch-bot.com/) 是 Works with Home Assistant 合作伙伴计划的成员，其 Matter 产品均属该计划。SwitchBot Matter 致力于确保其产品保持最新状态，并可在 Home Assistant 中随时使用。

  SwitchBot Matter Matter 设备在本地运行，可与 Home Assistant 中的 Matter 集成无缝集成。由于所有连接均在本地进行，状态更新和设备控制都会在 Home Assistant 中即时完成。

  [![Open **Add device** in your Home Assistant instance.](https://my.home-assistant.io/badges/add_matter_device.svg)](https://my.home-assistant.io/redirect/add_matter_device/?domain=switchbot)

  [了解有关 Home Assistant 中 Matter 的更多信息。](/home-assistant/integrations/matter/)

## 与 Home Assistant 兼容认证的设备

SwitchBot Matter 设备已通过其 Matter 网关之一获得认证：[SwitchBot Hub 2](https://www.switch-bot.com/products/switchbot-hub-2) 或 [Hub 3](https://www.switch-bot.com/products/switchbot-hub-3)。部分设备还通过基于 Wi-Fi 的 Matter 作为独立设备获得认证。

### 通过 Matter 网关

### 基于 Wi-Fi 的 Matter（独立设备，无需网关）

## 其他支持的设备

除已认证的设备外，以下设备也受支持：

- [SwitchBot Lock Ultra](https://www.switch-bot.com/products/switchbot-lock-ultra)（通过 Matter 网关）
- [SwitchBot Motion Sensor](https://www.switch-bot.com/products/motion-sensor)（通过 Matter 网关）
- [SwitchBot Multitasking Robot K11+](https://www.switch-bot.com/products/switchbot-robot-vacuum-k11)（基于 Wi-Fi 的 Matter）
