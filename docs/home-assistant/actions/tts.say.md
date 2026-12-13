---
title: 播放 TTS 消息
action: tts.say
domain: tts
description: 使用旧版文本转语音平台在媒体播放器上播放一条消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - tts.speak
  - tts.clear_cache
search: false
---

# 播放 TTS 消息

使用此动作将文本转换为语音，并通过通过 YAML 设置的旧版文本转语音（text-to-speech）平台在媒体播放器上播放。如果您是通过 UI 设置文本转语音的，请改用 [Speak](/home-assistant/actions/tts.speak/)。

每个旧版平台都会注册自己的此动作版本，以平台命名。例如，Google Translate 平台将其注册为 `tts.google_translate_say`。请将平台部分替换为您使用的平台。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中播放一条消息：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择您所用平台的 **Say a TTS message**。
6. 选择要在其上播放消息的 **Entity**，设置 **Message** 以及其他选项。
7. 选择 **Save**。

### UI 中的选项

- **`Entity`**：用于播放消息的媒体播放器。
- **`Message`**：您想要转换为语音的文本。
- **`Cache`**（可选）：将此消息存储在本地，这样当再次请求相同文本时，可以更快地生成输出。
- **`Language`**（可选）：播放消息所用的语言，使用平台要求的格式。
- **`Options`**（可选）：平台特有的其他设置，例如语音或音频格式。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，通过其平台特定的名称引用此动作，例如 `tts.google_translate_say`。将媒体播放器作为 `entity_id` 传入：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tts.google_translate_say
  data:
    entity_id: media_player.living_room
    message: "May the force be with you."
```

</details>

这会使用 Google Translate 平台在 `media_player.living_room` 上播放一条消息。要在所有媒体播放器上播放，请将 `entity_id` 设置为 `all`。

### YAML 中的选项

- **`entity_id`**（`string`，必需）：用于播放消息的媒体播放器。
- **`message`**（`string`，必需）：您想要转换为语音的文本。
- **`cache`**（`boolean`，可选，默认 `false`）：将此消息存储在本地，这样当再次请求相同文本时，可以更快地生成输出。
- **`language`**（`string`，可选）：播放消息所用的语言，使用平台要求的格式。
- **`options`**（`map`，可选）：平台特有的其他设置，例如语音或音频格式。

`options` 设置可以包含[首选音频设置](/home-assistant/integrations/tts/#preferred-audio-settings)，以及平台支持的其他任何设置，例如语音或语速。请查阅您的文本转语音平台的文档，了解其接受的设置。

## 了解更多

- 此动作将媒体播放器作为 `entity_id` 值传入，而不是作为目标（target）。
- 缓存会存储已合成的语音结果，这样下次播放相同消息时速度更快。更多详情，请参阅[缓存部分](/home-assistant/integrations/tts/#cache)。
- 如果媒体播放器无法播放平台生成的音频格式，请在 `options` 中设置[首选音频设置](/home-assistant/integrations/tts/#preferred-audio-settings)来进行转换。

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



- [语音播报](/home-assistant/actions/tts.speak/)：使用文本转语音在媒体播放器上播报消息。




- [清除 TTS 缓存](/home-assistant/actions/tts.clear_cache/)：移除缓存的文本转语音（text-to-speech）文件并清空内存。
