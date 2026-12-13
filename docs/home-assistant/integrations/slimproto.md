---
title: SlimProto (Squeezebox players)
ha_release: 2022.5
ha_domain: slimproto
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@marcelveldt'
ha_platforms:
  - media_player
description: 关于如何将基于 SlimProto 的播放器（例如 Squeezebox）集成到 Home Assistant 中，而无需媒体服务器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SlimProto (Squeezebox players)

**SlimProto** 集成 集成允许您直接从 Home Assistant 控制 [Squeezebox](https://en.wikipedia.org/wiki/Squeezebox_%28network_music_player%29) 音乐播放器，而无需诸如 Logitech Media Server 之类的外部媒体服务器。这使您可以控制 Classic、Transporter、Duet、Boom、Radio 和 Touch 等 Squeezebox 硬件，以及 [Squeezelite](https://github.com/ralph-irving/squeezelite)、[PiCorePlayer](https://www.picoreplayer.org/) 或 [Max2Play](https://www.max2play.com/en/) 等软件播放器。对于真正的 DIY 爱好者，[甚至还有适用于 ESP32 的播放器](https://github.com/sle118/squeezelite-esp32)。

## 配置

要将 SlimProto (Squeezebox players) device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=slimproto)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=slimproto) 按钮。

- 搜索 **SlimProto (Squeezebox players)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

:::note
此集成直接与运行 "SLIM" 协议的播放器通信，实际上是将 Home Assistant 变成媒体服务器，因此您不需要像 Logitech Media Server 或 Roon 这样的外部媒体服务器。这意味着您想播放的媒体可以在 Home Assistant 本身中获取，例如通过 [Radio Browser](/home-assistant/integrations/radio_browser) 集成或自定义的 [Music Assistant](https://github.com/music-assistant/hass-music-assistant) 集成。
:::

## 仅支持基本功能

此集成旨在尽可能简单，允许从 Home Assistant 对播放器进行基本控制，并可以向播放器发送要流式播放的 URL。

在撰写本文时，以下功能尚不支持：

- 播放器分组（同步的多房间音频）- 将在后续版本中添加。
- 显示屏支持（针对官方 Squeezebox 硬件）- 如果有足够的兴趣，可能会在后续版本中添加。

## 高级：播放器事件

集成本身未处理的播放器发出的事件（例如按下播放器上的“下一曲”按钮）将被转发到 Home Assistant 事件总线，供您采取行动，例如使用自动化（automation）。

提交的事件是 `slimproto_event`。
