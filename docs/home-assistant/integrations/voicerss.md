---
title: VoiceRSS
ha_release: 0.35
ha_domain: voicerss
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Speech
ha_iot_class: Cloud Push
ha_quality_scale: legacy
ha_platforms:
  - tts
description: 如何在 Home Assistant 中设置 VoiceRSS TTS 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**VoiceRSS** 集成 使用 [VoiceRSS](http://www.voicerss.org/) 文本转语音引擎，以自然的声音朗读文本。

## 配置

要启用 VoiceRSS 的文本转语音功能，请将以下几行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
tts:
  - platform: voicerss
    api_key: YOUR_API_KEY
```

```yaml
api_key:
  description: VoiceRSS 的 API 密钥。
  required: true
  type: string
language:
  description: 要使用的语言。
  required: false
  type: string
  default: "`en-us`"
codec:
  description: 音频编解码器。
  required: false
  type: string
  default: mp3
format:
  description: 音频采样格式。
  required: false
  type: string
  default: 8khz_8bit_mono
```

允许的取值请查看 [VoiceRSS API 文档](http://www.voicerss.org/api/)。

## 完整配置示例

下面的配置示例展示了一个条目的样子：

```yaml
# Example configuration.yaml entry
tts:
  - platform: voicerss
    api_key: YOUR_API_KEY
    language: "de-de"
    codec: mp3
    format: "8khz_8bit_mono"
```

某些 media_player 需要特定的格式。例如 Sonos 需要使用 '44khz_16bit_stereo' 格式。
