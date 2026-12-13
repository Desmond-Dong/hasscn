---
title: Bose SoundTouch
ha_release: 0.34
ha_domain: soundtouch
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@kroimon'
ha_platforms:
  - media_player
description: 将 Bose SoundTouch 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Bose SoundTouch** 集成 集成允许您从 Home Assistant 控制 [Bose SoundTouch](https://www.soundtouch.com/) 扬声器。

## 配置

要将 Bose SoundTouch device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=soundtouch)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=soundtouch) 按钮。

- 搜索 **Bose SoundTouch** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 播放媒体

您可以使用 ```media_player.play_media``` 在 6 个预配置的预设之间切换

```yaml
# Play media preset
- action: media_player.play_media
  target:
    entity_id: media_player.soundtouch_living_room
  data:
    media_content_id: 1..6
    media_content_type: PLAYLIST
```

您还可以播放 HTTP（非 HTTPS）URL：

```yaml
# Play media URL
- action: media_player.play_media
  target:
    entity_id: media_player.soundtouch_living_room
  data:
    media_content_id: http://example.com/music.mp3
    media_content_type: MUSIC
```

### 文本转语音服务

只有当您的 Home Assistant 配置为 HTTP 而非 HTTPS 时，才能使用 [Google 文本转语音](/home-assistant/integrations/google_translate) 或 [Amazon Polly](/home-assistant/integrations/amazon_polly) 等 TTS 服务（这是当前设备的限制，固件升级已在计划中）。

如果您想以 SSL 方式将 Home Assistant 安装发布到互联网上，一种变通方法是将 HTTPS Web 服务器配置为反向代理（例如 [NGINX](https://www.home-assistant.io/docs/ecosystem/nginx/)），并让您的 Home Assistant 配置在本地网络中保持 HTTP。这样，SoundTouch 设备将能够在本地通过 HTTP 访问 TTS 文件，而您的配置在互联网上则是 HTTPS。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
