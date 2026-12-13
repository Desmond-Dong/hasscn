---
title: Music Player Daemon (MPD)
ha_release: pre 0.7
ha_domain: mpd
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: device
ha_category:
  - Music & radio services
ha_iot_class: Local Polling
ha_config_flow: true
ha_platforms:
  - media_player
description: 将 Music Player Daemon 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Music Player Daemon (MPD)

**Music Player Daemon** 集成 集成允许您从 Home Assistant 控制 [Music Player Daemon](https://www.musicpd.org/)。遗憾的是，它不支持操作播放列表（添加或删除歌曲），也不支持在歌曲之间添加过渡效果。

尽管无法操作播放列表，但可以在自动化或场景中使用 `play_media` 动作来加载已保存的播放列表。

## 配置

要将 Music Player Daemon (MPD) device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mpd)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mpd) 按钮。

- 搜索 **Music Player Daemon (MPD)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

加载名为 "DeckMusic" 的已保存播放列表并设置音量的脚本示例：

```yaml
relaxdeck:
    sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.main
      data:
        media_content_type: playlist
        media_content_id: DeckMusic

    - action: media_player.volume_set
      target:
        entity_id: media_player.main
      data:
        volume_level: 0.60
```

此平台适用于 [Music Player Daemon](https://www.musicpd.org/)，以及 [Pi MusicBox](https://pimusicbox.github.io/) 所使用的、带有 [Mopidy-MPD](https://mopidy.com/ext/mpd/) 的 [mopidy](https://www.mopidy.com/)。虽然这些都基于相同的 MPD 协议，但并非所有实现都支持所有功能，尤其是在专辑封面、内嵌封面和音量控制方面。如果未检测到相关支持，该平台会优雅地降级。
