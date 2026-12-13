---
title: Pico TTS
ha_release: 0.36
ha_domain: picotts
ha_integration_type: service
ha_category:
  - Speech
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@rrooggiieerr'
ha_platforms:
  - tts
description: 有关如何在 Home Assistant 中设置 Pico 文本转语音的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Pico TTS

**Pico TTS** 集成 集成使用 [Pico TTS 库](https://github.com/naggety/picotts) 以自然的声音朗读文本。
Pico TTS 是一个强大的开源引擎，可在本地运行（无需云端），因此即使没有互联网连接也能工作。

## 配置

要将 Pico TTS service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=picotts)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=picotts) 按钮。

- 搜索 **Pico TTS** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Language`**：要使用的语言。支持的语言有 `en-US`、`en-GB`、`de-DE`、`es-ES`、`fr-FR` 和 `it-IT`。

## 支持的功能

**Pico TTS** 集成提供以下实体。

### 文本转语音

**Pico TTS** 集成 集成为您配置的语言添加一个文本转语音实体。要将文本转换为语音，您可以使用 [**Text-to-speech (TTS): Speak** (`tts.speak`)](/home-assistant/actions/tts.speak) 动作 动作。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tts.speak
  target:
    entity_id: tts.pico_tts_en_us
  data:
    media_player_entity_id: media_player.living_room
    message: "The frogs have escaped from their containment!"
```

</details>

## 移除集成

此集成遵循标准的集成移除流程。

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
