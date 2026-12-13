---
title: 在卫星设备上开始对话
action: assist_satellite.start_conversation
domain: assist_satellite
description: 从 Assist 卫星设备开始一段对话。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - assist_satellite.announce
  - assist_satellite.ask_question
search: false
---

# 在卫星设备上开始对话

使用此动作从 Assist 卫星设备开始一段对话。卫星设备会播报一条消息，然后监听一个或多个语音命令。

卫星设备所配置的[流水线](/home-assistant/voice_control/voice_remote_local_assistant/)必须使用支持对话的[对话代理](/home-assistant/integrations/conversation/)，例如 [OpenAI](/home-assistant/integrations/openai_conversation/) 或 [Google Generative AI](/home-assistant/integrations/google_generative_ai_conversation/)。内置的 Assist 对话代理尚不支持对话。

如果您提供文本，卫星设备会使用其配置的流水线中的[文本转语音](/home-assistant/integrations/tts/)系统将其转换为音频。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中开始一段对话：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要在其上开始对话的卫星设备。
6. 在该目标显示的动作中，选择 **Start conversation on satellite**。
7. 设置要开始的 **Message** 或 **Media ID**，以及其他任何选项。
8. 选择 **Save**。

### UI 中的选项

- **`Message`**（可选）：用于开始对话的消息。卫星设备会通过文本转语音将其朗读出来。
- **`Media ID`**（可选）：用于开始的媒体 ID，代替使用文本转语音。
- **`Extra system prompt`**（可选）：关于该请求的背景信息，会传递给对话代理。这有助于代理理解“是”或“否”之类的简短回复。
- **`Preannounce`**（可选）：在开始消息或媒体之前播放提示音。默认开启。
- **`Preannounce media ID`**（可选）：在开始消息或媒体之前播放的自定义媒体 ID，代替默认的提示音。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `assist_satellite.start_conversation`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: assist_satellite.start_conversation
  target:
    entity_id: assist_satellite.living_room
  data:
    start_message: You left the lights on in the living room. Turn them off?
    extra_system_prompt: >-
      The user left the lights on in the living room and is being asked
      whether to turn them off.
```

</details>

这会在 `assist_satellite.living_room` 上开始一段对话。

### YAML 中的选项

- **`start_message`**（`string`，可选）：用于开始对话的消息。卫星设备会通过文本转语音将其朗读出来。
- **`start_media_id`**（`string`，可选）：用于开始的媒体 ID，代替使用文本转语音。
- **`extra_system_prompt`**（`string`，可选）：关于该请求的背景信息，会传递给对话代理。这有助于代理理解“是”或“否”之类的简短回复。
- **`preannounce`**（`boolean`，可选，默认 `true`）：在开始消息或媒体之前播放提示音。
- **`preannounce_media_id`**（`string`，可选）：在开始消息或媒体之前播放的自定义媒体 ID，代替默认的提示音。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 assist_satellite 实体 运行动作。

- **实体**：一个特定的 assist_satellite 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 assist_satellite 实体。
- **区域**：某个房间或区域中的所有 assist_satellite 实体。
- **楼层**：某个楼层上的所有 assist_satellite 实体。
- **标签**：共享某个标签的所有 assist_satellite 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 assist_satellite 实体。

## 温馨提示

- 请提供开始消息或媒体 ID 之一。消息会通过文本转语音朗读出来，而媒体 ID 则播放您自己的音频。
- 默认情况下，在开始消息之前会播放提示音。要使用您自己的声音，请设置预播报媒体 ID。要关闭提示音，请将 preannounce 设置为 `false`。
- 额外的系统提示词为对话代理提供上下文，使其能够正确理解“是”或“否”之类的简短回复。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在就寝时间询问是否关灯

在就寝时间，如果客厅的灯仍然亮着，则开始一段对话，询问是否将其关闭。

- **触发器**：时间：23:00
- **条件**：状态
  - **实体**：客厅灯
  - **状态**：开
- **动作**：Start conversation on satellite
  - **目标**：客厅卫星设备
  - **消息**：You left the lights on in the living room. Turn them off?

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Ask whether to turn off the lights at bedtime"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: state
      entity_id: light.living_room
      state: "on"
  actions:
    - action: assist_satellite.start_conversation
      target:
        entity_id: assist_satellite.living_room
      data:
        start_message: You left the lights on in the living room. Turn them off?
        extra_system_prompt: >-
          The user left the lights on in the living room and is being asked
          whether to turn them off.
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [在卫星设备上播报](/home-assistant/actions/assist_satellite.announce/)：在 Assist 卫星设备上播报一条消息。




- [在 Assist 卫星上提问](/home-assistant/actions/assist_satellite.ask_question/)：在 Assist 卫星上提问并获取响应。
