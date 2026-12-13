---
title: OpenGarage
ha_release: 0.44
ha_domain: opengarage
ha_integration_type: device
ha_category:
  - Blinds & curtains
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@danielhiversen'
ha_platforms:
  - binary_sensor
  - button
  - cover
  - light
  - sensor
description: 如何将 OpenGarage.io 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# OpenGarage

**OpenGarage** 集成 让你可以通过 Home Assistant 控制开源的 [OpenGarage.io](https://opengarage.io/) 设备。

在受支持的设备上，该集成还提供一个用于控制车库门开启器灯光的灯实体（entity）。只有当 OpenGarage 报告支持灯光时，才会创建该灯实体。

## 配置

要将 OpenGarage device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=opengarage)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=opengarage) 按钮。

- 搜索 **OpenGarage** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
