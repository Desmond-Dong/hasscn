---
title: Eve
ha_release: 2025.4
ha_iot_class: Local Push
ha_categories:
  - sensors
  - plugs_switches
  - climate.thermostats_heating
ha_domain: eve
ha_integration_type: brand
ha_platforms:
  - binary_sensor
  - cover
  - sensor
ha_iot_standard: matter
ha_brand: true
works_with:
  - matter
description: 使用 Matter 集成连接并控制您的 Eve Matter 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Eve

[Eve](https://www.evehome.com/) 是 Works with Home Assistant 合作伙伴计划的成员，其 Matter 产品均属该计划。Eve 致力于确保其产品保持最新状态，并可在 Home Assistant 中随时使用。

  Eve Matter 设备在本地运行，可与 Home Assistant 中的 Matter 集成无缝集成。由于所有连接均在本地进行，状态更新和设备控制都会在 Home Assistant 中即时完成。

  [![Open **Add device** in your Home Assistant instance.](https://my.home-assistant.io/badges/add_matter_device.svg)](https://my.home-assistant.io/redirect/add_matter_device/?domain=eve)

  [了解有关 Home Assistant 中 Matter 的更多信息。](/home-assistant/integrations/matter/)

## 经 Home Assistant 认证可用的设备

## 已知限制

一些 Eve 设备最初仅作为蓝牙或 HomeKit 型号销售，需要先升级固件到 Matter，才能通过 Matter 集成在 Home Assistant 中进行设置。Eve 的升级过程需要 iPhone 或 iPad，以及 Apple Thread 边界路由器，例如 HomePod mini 或 Apple TV 4K（第 2 代或更新）。没有 Apple 设备，这些型号无法升级到 Matter。

购买前，请查看 [Eve 的 Matter 升级指南](https://www.evehome.com/en/upgrade-to-matter)，确认设备是否开箱即支持 Matter，还是需要先进行升级。
