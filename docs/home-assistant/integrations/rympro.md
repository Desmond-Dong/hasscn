---
title: Read Your Meter Pro
ha_release: 2023.2
ha_domain: rympro
ha_integration_type: hub
ha_category:
  - Meters & leak detection
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@OnFreund'
  - '@elad-bar'
  - '@maorcc'
ha_platforms:
  - sensor
description: 通过 Read Your Meter Pro 集成水表的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Read Your Meter Pro

**Read Your Meter Pro** 集成 会连接到 [Read Your Meter Pro](https://rym-pro.com/) 账户，将水表读数获取到 Home Assistant 中。

## 配置

要将 Read Your Meter Pro hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rympro)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rympro) 按钮。

- 搜索 **Read Your Meter Pro** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的平台：

- [传感器（Sensor）](/home-assistant/integrations/sensor/)
