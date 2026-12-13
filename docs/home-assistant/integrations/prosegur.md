---
title: Prosegur Alarm
ha_release: 2021.8
ha_domain: prosegur
ha_integration_type: hub
ha_category:
  - Alarm systems
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@dgomes'
ha_platforms:
  - alarm_control_panel
  - camera
  - diagnostics
description: 将 Prosegur 智能报警系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Prosegur Alarm

将 [Prosegur](https://www.prosegur.com/) 智能报警系统集成到 Home Assistant。

Prosegur 是一家在伊比利亚半岛、南美和南非提供入侵防护与检测系统的公司，以保障您住宅的安全。

Prosegur 拥有一系列可通过云服务远程控制的联网报警系统。本集成通过该云服务的 API 接入，提供与其移动应用类似的功能。

目前 Home Assistant 中支持以下设备类型：
- 报警器
- 摄像头

## 配置

要将 Prosegur Alarm hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=prosegur)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=prosegur) 按钮。

- 搜索 **Prosegur Alarm** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
