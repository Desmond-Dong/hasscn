---
title: FiveM
ha_release: 2022.3
ha_domain: fivem
ha_integration_type: service
ha_category:
  - Gaming
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@Sander0542'
ha_platforms:
  - binary_sensor
  - sensor
description: 将 FiveM 服务器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# FiveM

FiveM 允许玩家与其他玩家在线游玩 [Rockstar Games](https://www.rockstargames.com) 的游戏 [Grand Theft Auto V](https://www.rockstargames.com/V)。FiveM 增加了对自定义资源的支持。FiveM 集成让您可以在 Home Assistant 中从 FiveM 服务器获取信息。

## 配置

要将 FiveM service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fivem)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fivem) 按钮。

- 搜索 **FiveM** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 二进制传感器

该集成为来自 FiveM 服务器的以下信息提供二进制传感器：

- 连接状态

## 传感器

该集成为来自 FiveM 服务器的以下信息提供传感器：

- 在线玩家数量（玩家名称可在状态属性中查看）
- 最大玩家数量
- 资源数量（资源名称可在状态属性中查看）
