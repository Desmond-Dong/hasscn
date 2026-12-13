---
title: 播放公告
action: music_assistant.play_announcement
domain: music_assistant
description: 在 Music Assistant 播放器上播放公告，并提供精细的控制选项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - music_assistant.play_media
  - music_assistant.transfer_queue
search: false
---

# 播放公告

使用此动作在 Music Assistant 播放器上播放公告，可以是声音，也可以是语音文本。播放声音时，请设置 URL，例如在检测到移动时播放门铃声音。播放语音文本时，请设置消息以及朗读该消息的[文本转语音（text-to-speech）](/home-assistant/integrations/tts/)实体。请设置 URL 或消息，切勿同时设置两者。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中播放公告：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要播放公告的 Music Assistant 媒体播放器。
6. 在该目标显示的动作中，在 **Music Assistant** 下，选择 **Play announcement**。
7. 填写您想要使用的选项。
8. 选择 **Save**。

### 界面中的选项

- **`Message`**：要播报的文本。请同时设置一个文本转语音实体，并将 URL 留空。
- **`Text-to-speech entity`**：朗读消息的文本转语音实体。设置消息时必填。
- **`URL`**：通知声音的 URL。设置此项而不是消息。
- **`Use pre-announce`**：启用后，会在公告播放前播放一段预告音。
- **`Pre-announce URL`**：预告音的 URL。
- **`Announce volume`**：公告的强制音量级别。省略此项以使用播放器的默认音量。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `music_assistant.play_announcement`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: music_assistant.play_announcement
  target:
    entity_id: media_player.kitchen_speaker
  data:
    url: http://example.com/doorbell.mp3
```

</details>

要播报语音文本，请提供消息以及朗读该消息的文本转语音实体：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: music_assistant.play_announcement
  target:
    entity_id: media_player.kitchen_speaker
  data:
    message: Dinner is ready!
    tts_entity_id: tts.piper
```

</details>

### YAML 中的选项

- **`message`**（`string`，可选）：要播报的文本，由 `tts_entity_id` 中设置的实体朗读。请设置 `message` 或 `url`，切勿同时设置两者。
- **`tts_entity_id`**（`string`，可选）：朗读消息的文本转语音实体。设置 `message` 时必填。
- **`url`**（`string`，可选）：通知声音的 URL。请设置 `message` 或 `url`，切勿同时设置两者。
- **`use_pre_announce`**（`boolean`，可选，默认 `false`）：设置为 `true` 时，会在公告播放前播放一段预告音。
- **`pre_announce_url`**（`string`，可选）：预告音的 URL。
- **`announce_volume`**（`integer`，可选）：公告的强制音量级别，范围为 1 到 100。省略此项以使用播放器的默认音量。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 media_player 实体 运行动作。

- **实体**：一个特定的 media_player 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 media_player 实体。
- **区域**：某个房间或区域中的所有 media_player 实体。
- **楼层**：某个楼层上的所有 media_player 实体。
- **标签**：共享某个标签的所有 media_player 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 media_player 实体。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [播放媒体](/home-assistant/actions/music_assistant.play_media/)：在 Music Assistant 播放器上播放媒体，并提供精细的控制选项。




- [转移播放队列](/home-assistant/actions/music_assistant.transfer_queue/)：将一个播放器的队列转移到另一个 Music Assistant 播放器。
