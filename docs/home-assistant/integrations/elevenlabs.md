---
title: ElevenLabs
ha_release: 2024.8
ha_domain: elevenlabs
ha_integration_type: service
ha_category:
  - Speech
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@sorgfresser'
ha_platforms:
  - diagnostics
  - stt
  - tts
description: 关于如何在 Home Assistant 中设置 ElevenLabs 文本转语音的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# ElevenLabs

**ElevenLabs** 集成 集成添加了对 [ElevenLabs](https://elevenlabs.io/) 的支持，可用作文本转语音（以自然的声音朗读文本）以及语音转文本（将语音转换为文本）。

## 前提条件

- 使用此集成需要 ElevenLabs 账户。免费账户即可满足基本使用。
- 如需自定义语音或更多配额，则需要订阅。
- 你需要从 ElevenLabs 网站获取你的 API 密钥。
- 你的 API 密钥需要以下权限：
  - Text to Speech（文本转语音）
  - Speech to Text（语音转文本）
  - Voices（只读）
  - Models（只读）

## 配置

要将 ElevenLabs service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=elevenlabs)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=elevenlabs) 按钮。

- 搜索 **ElevenLabs** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：你的 ElevenLabs API 密钥。它需要具备[前提条件](#prerequisites)中列出的权限。

### 文本转语音

有关可以使用哪些语言的概览，请查看[支持语言的完整列表](https://elevenlabs.io/languages)。

有关哪些语音可供使用的说明，请查看你的 VoiceLab 语音。

要查看可用模型及其优势，请查看[模型文档](https://elevenlabs.io/docs/speech-synthesis/models)。

### 语音转文本

支持语言的概览可在[支持语言的完整列表](https://elevenlabs.io/docs/capabilities/speech-to-text#supported-languages)中查看。

模型列表及其功能可在[模型文档](https://elevenlabs.io/docs/capabilities/speech-to-text#models)中确定。

## 在自动化中使用 ElevenLabs 文本转语音

要在自动化或脚本中使用 ElevenLabs 文本转语音，请使用 [**Speak**](/home-assistant/actions/tts.speak/) 动作，并选择你的 ElevenLabs 文本转语音实体（entity）作为目标。该实体默认命名为 ElevenLabs。

你可以在动作的 **Options** 字段中设置 ElevenLabs 特有的 `voice` 和 `model` 选项。有关支持的选项，请参阅[配置](#configuration)。

### 配置

以下设置可以在集成的选项中以及 `tts.speak` 服务的 `options` 参数中进行配置。

```yaml
voice:
  description: "要使用的 ElevenLabs 语音的 Voice ID。将覆盖实体的默认语音！"
  required: false
  type: string
model:
  description: "要使用的文本转语音模型的 Model ID。将覆盖实体的默认模型！"
  required: false
  type: string
Speech-to-text model:
  description: "要使用的语音转文本模型的 Model ID。将覆盖实体的默认模型！"
  required: false
  type: string
Auto-detect language:
  description: "是否让语音转文本自动检测所使用的语言，将覆盖语音助手中选择的语言！"
  required: false
  type: boolean
  default: false
```

有关在 Home Assistant 中使用文本转语音的更多信息以及所有可用选项的更多详情，请参阅 [TTS 文档](/home-assistant/integrations/tts/)。

有关在 Home Assistant 中使用语音转文本的更多信息以及所有可用选项的更多详情，请参阅 [STT 文档](/home-assistant/integrations/stt/)。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。
