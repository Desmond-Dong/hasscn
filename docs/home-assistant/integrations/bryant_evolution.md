---
title: Bryant Evolution
featured: false
ha_release: 2024.8
ha_domain: bryant_evolution
ha_integration_type: device
ha_category:
  - Climate
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@danielsmyers'
ha_platforms:
  - climate
description: 关于如何使用 System Access Module 集成 Bryant Evolution HVAC 系统的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Bryant Evolution

**Bryant Evolution** 集成可让您控制 Bryant Evolution HVAC 系统。

## 前提条件

- 需要将 System Access Module 连接到 HVAC 系统（例如 Bryant SYSTXBBRCT01）。

安装步骤：

1. 将 System Access Module 连接到运行 Home Assistant 的设备，例如使用 RS-232 转 USB 适配器。
2. 在 Home Assistant 中安装 Bryant Evolution 集成，并传入设备所连接的串口名称（例如 `/dev/ttyUSB0`）

## 配置

要将 Bryant Evolution device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=bryant_evolution)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=bryant_evolution) 按钮。

- 搜索 **Bryant Evolution** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
