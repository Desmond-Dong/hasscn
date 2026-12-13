---
title: 在 Assist 卫星上提问
action: assist_satellite.ask_question
domain: assist_satellite
response: required
description: 在 Assist 卫星上提问并获取响应。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - assist_satellite.announce
  - assist_satellite.start_conversation
search: false
---

# 在 Assist 卫星上提问

使用此动作在 Assist 卫星上提问，监听响应，并将其与可能的答案列表进行匹配。匹配到的答案会返回到响应变量中，以便你决定在自动化或脚本中接下来要做什么。

如果你以文本形式提供问题，卫星会使用其配置的[管道](/home-assistant/voice_control/voice_remote_local_assistant/)的[文本转语音](/home-assistant/integrations/tts/)系统将其转换为音频。响应会使用同一管道的[语音转文本](/home-assistant/integrations/stt/)系统进行转写。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中提问：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他内容调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 搜索并选择 **在 Assist 卫星上提问**。
6. 选择要在其上提问的 **实体**，设置 **问题**，并添加可能的 **答案**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，你在 **实体** 字段中选择卫星。

### UI 中的选项

- **`实体`**（必需）：要在其上提问的 Assist 卫星。
- **`问题`**（可选）：要提问的问题。卫星会使用文本转语音将其朗读出来。
- **`问题媒体 ID`**（可选）：用于代替文本转语音来提问的媒体 ID。
- **`答案`**（可选）：用于与响应进行匹配的可能答案。每个答案都有一个 ID 和一组句子模板。
- **`预播报`**（可选）：在提问前播放声音。默认开启。
- **`预播报媒体 ID`**（可选）：用于在提问前代替默认提示音播放的自定义媒体 ID。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `assist_satellite.ask_question`。将卫星作为 `entity_id` 传入，并将结果存储在响应变量中：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: assist_satellite.ask_question
  data:
    entity_id: assist_satellite.kitchen
    question: What kind of music would you like to listen to?
    answers:
      - id: jazz
        sentences:
          - "[some] jazz [music] [please]"
          - something spicy
      - id: rock
        sentences:
          - "[some] rock [music] [please]"
          - something with a beat
  response_variable: answer
```

</details>

这会在 `assist_satellite.kitchen` 上提问，并将匹配到的答案存储在 `answer` 响应变量中。

### YAML 中的选项

- **`entity_id`**（`string`，必需）：要在其上提问的 Assist 卫星。
- **`question`**（`string`，可选）：要提问的问题。卫星会使用文本转语音将其朗读出来。
- **`question_media_id`**（`string`，可选）：用于代替文本转语音来提问的媒体 ID。
- **`answers`**（`list`，可选）：用于与响应进行匹配的可能答案。每个答案都有一个 id 和一组句子。
- **`preannounce`**（`boolean`，可选，默认 `true`）：在提问前播放声音。
- **`preannounce_media_id`**（`string`，可选）：用于在提问前代替默认提示音播放的自定义媒体 ID。

`answers` 中的每个条目具有以下结构：

- `id`：答案的唯一标识符，当响应匹配时会返回该标识符。
- `sentences`：用于与响应进行匹配的[句子模板](https://contributors.home-assistant.io/translate/voice/template-syntax/#template-syntax)列表。

句子模板可以包含通配符 `{slots}`，用于捕获响应的一部分。例如，`play {album} by {artist}` 会匹配 "play the white album by the beatles"，将 "the white album" 存储在 `slots.album` 中，并将 "the beatles" 存储在 `slots.artist` 中。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作会在响应变量中返回匹配到的答案，包含以下字段：

- `id`：匹配答案的 ID，如果没有匹配项则为空。
- `sentence`：响应的转写文本。
- `slots`：匹配句子中任何通配符 `{slots}` 捕获的值。

如果省略 `answers`，此动作不会尝试匹配任何内容，转写后的响应可在 `sentence` 中获取。

## 注意事项

- 默认会在提问前播放提示音。要使用自己的声音，请设置预播报媒体 ID。要关闭提示音，请将 preannounce 设置为 `false`。
- 与大多数动作不同，此动作将卫星作为 `entity_id` 值，而不是目标。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [在卫星设备上播报](/home-assistant/actions/assist_satellite.announce/)：在 Assist 卫星设备上播报一条消息。




- [在卫星设备上开始对话](/home-assistant/actions/assist_satellite.start_conversation/)：从 Assist 卫星设备开始一段对话。
