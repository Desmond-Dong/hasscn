---
title: Yale Home
ha_release: 2024.9
ha_domain: yale_home
ha_integration_type: virtual
ha_supporting_domain: yale
ha_supporting_integration: Yale
ha_codeowners:
  - '''@bdraco'''
ha_config_flow: true
ha_platforms:
  - binary_sensor
  - button
  - camera
  - diagnostics
  - event
  - lock
  - sensor
ha_iot_class: Cloud Push
ha_dhcp: true
description: 使用 Yale 集成连接并控制您的 Yale Home 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Yale Home

Home Assistant 对 Yale Home 设备的支持由
[Yale](/home-assistant/integrations/yale)
集成提供。

Yale Home 设备要么是贴牌设备，要么是共享相同通信协议的设备，因此可以通过
[Yale](/home-assistant/integrations/yale)
集成来使用它们。

## 配置

要将 Yale Home 集成 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=yale)

Yale Home 可以被 Home Assistant 自动发现。如果发现了一个实例，
它将显示为 **已发现**。然后您就可以立即进行设置。

<details>
<summary>手动配置步骤</summary>

如果没有被自动发现，别担心！您可以设置一个
手动集成条目：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=yale) 按钮。

- 搜索 **Yale Home** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 使用信息

有关如何在 Home Assistant 中使用 Yale Home 的更多文档，请参阅
[Yale 集成文档页面](/home-assistant/integrations/yale)。
