---
title: LinkPlay
ha_domain: linkplay
ha_release: 2024.8
ha_integration_type: hub
ha_category:
  - Speakers & audio
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@Velleman'
ha_platforms:
  - button
  - diagnostics
  - media_player
  - select
description: 使用 LinkPlay 集成连接并控制您的 LinkPlay 媒体播放器 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LinkPlay

Home Assistant 的 **LinkPlay** 集成 允许您控制各种基于 LinkPlay 协议的媒体播放器。该集成支持通过 [Zeroconf](/home-assistant/integrations/zeroconf) 在本地网络上自动发现设备。

## 配置

要将 LinkPlay hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=linkplay)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=linkplay) 按钮。

- 搜索 **LinkPlay** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 功能

### 媒体播放器

媒体播放器实体（entity）提供来自媒体播放器集成的强大控制和播放功能，并额外提供：

- **预设播放**：使用动作 `linkplay.play_preset` 播放设备上配置的 LinkPlay 预设。
- **多房间（Multiroom）**：将多个 LinkPlay 设备组合成多房间。使用动作 `media_player.join` 和 `media_player.unjoin`。

### 按钮

按钮实体提供设备上可用的一些额外 LinkPlay 功能：

- **时间同步**：将设备的内部时钟与 Home Assistant 中的当前时间同步。
- **重启设备**：重启设备，便于故障排除和维护。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
