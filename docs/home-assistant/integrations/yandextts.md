---
title: Yandex TTS
ha_release: 0.36
ha_domain: yandextts
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Speech
ha_iot_class: Cloud Push
ha_quality_scale: legacy
ha_platforms:
  - tts
description: 如何在 Home Assistant 中设置 Yandex SpeechKit TTS 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Yandex TTS** 集成 集成使用 [Yandex SpeechKit](https://tech.yandex.com/speechkit/) 文本转语音引擎，以自然的声音朗读文本。

:::important
此集成仅适用于旧的 API 密钥。对于新的 API 密钥，无法使用此集成。
:::

## 配置

要启用 Yandex SpeechKit 的文本转语音功能，请将以下几行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
tts:
  - platform: yandextts
    api_key: THE_API_KEY
```

```yaml
api_key:
  description: 使用此服务所需的 API 密钥。
  required: true
  type: string
language:
  description: "要使用的语言。支持的语言有 `en-US`、`ru-RU`、`uk-UK` 和 `tr-TR`。"
  required: false
  type: string
  default: "`en-US`"
codec:
  description: "音频编解码器。支持的编解码器有 `mp3`、`wav` 和 `opus`。"
  required: false
  type: string
  default: "`mp3`"
voice:
  description: "说话人声音。支持的女性声音有 `jane`、`oksana`、`alyss`、`omazh`、`silaerkan`、`nastya`、`sasha`、`tanya`、`tatyana_abramova`、`voicesearch` 和 `zombie`。男性声音有 `zahar`、`ermil`、`levitan`、`ermilov`、`kolya`、`kostya`、`nick`、`erkanyavas`、`zhenya`、`anton_samokhvalov`、`ermil_with_tuning`、`robot`、`dude` 和 `smoky`。"
  required: false
  type: string
  default: "`zahar`"
emotion:
  description: "说话人的情感语调。支持的情感有 `good`（友好）、`evil`（愤怒）和 `neutral`（中性）"
  required: false
  type: string
  default: "`neutral`"
speed:
  description: 语音速度。最高速度为 `3`，最低为 `0,1`
  required: false
  type: float
  default: "`1`"
```

详情请查阅 [API 文档](https://tech.yandex.com/speechkit/cloud/doc/guide/concepts/tts-http-request-docpage/)。英文版文档似乎已过时。您可以[通过电子邮件](https://tech.yandex.com/speechkit/cloud/)或[在线](https://developer.tech.yandex.ru/)申请 API 密钥。

## 完整配置示例

下面的配置示例展示了一个条目的样子：

```yaml
# Example configuration.yaml entry
tts:
  - platform: yandextts
    api_key: YOUR_API_KEY
    language: "ru-RU"
    codec: mp3
    voice: oksana
    emotion: evil
    speed: 2
```
