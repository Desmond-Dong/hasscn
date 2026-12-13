---
title: Linn / OpenHome
ha_release: 0.39
ha_domain: openhome
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@bazwilliams'
ha_platforms:
  - media_player
  - update
description: 将 Linn DS 和 Openhome 渲染器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Linn / OpenHome

**Linn / OpenHome** 集成 允许你将 [Openhome 兼容渲染器](http://openhome.org/)连接到 Home Assistant，例如 [Linn Products Ltd](https://www.linn.co.uk) 的 HiFi 流媒体播放器。它允许你控制媒体播放、音量、音源，并查看当前正在播放的项目。

## 配置

要将 Linn / OpenHome device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=openhome)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=openhome) 按钮。

- 搜索 **Linn / OpenHome** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 本地音频播放动作示例

```yaml
actions:
  - action: media_player.play_media
    target:
      entity_id: media_player.linn_bedroom
    data:
      media_content_id: "http://172.24.32.13/Doorbell.mp3"
      media_content_type: music
```

### 网络流媒体播放动作示例

```yaml
  - action: media_player.play_media
    target:
      entity_id: media_player.linn_bedroom
    data:
      media_content_id: "http://media-ice.musicradio.com:80/ClassicFMMP3"
      media_content_type: music
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
