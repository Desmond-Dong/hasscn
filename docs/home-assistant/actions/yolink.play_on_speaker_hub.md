---
title: 在 SpeakerHub 上播放
action: yolink.play_on_speaker_hub
domain: yolink
description: 将文本转换为语音，并在 YoLink SpeakerHub 上播放。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 在 SpeakerHub 上播放

**YoLink: 在 SpeakerHub 上播放**动作会将文本消息转换为语音，并在 YoLink SpeakerHub 上播放。你可以选择先播放提示音、为此消息设置音量，以及重复播放消息。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中播放消息：

1. 进入 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **YoLink: 在 SpeakerHub 上播放**。
6. 选择要在其上播放消息的 **SpeakerHub 设备**。
7. 输入要播放的**文本消息**。
8. 可选：设置**提示音**、**音量**和**重复**次数。
9. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。你需要通过 **SpeakerHub 设备**选项来选择 SpeakerHub。

### 用户界面中的选项

- **`SpeakerHub device`**（必需）：要在其上播放消息的 SpeakerHub 设备。
- **`Text message`**（必需）：要播放的文本消息。
- **`Tone`**（可选）：在消息之前播放的提示音。
- **`Volume`**（可选）：仅用于此消息的音量，介于 0 到 15 之间。
- **`Repeat`**（可选）：消息重复播放的次数，介于 0 到 10 之间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `yolink.play_on_speaker_hub`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: yolink.play_on_speaker_hub
  data:
    target_device: 12a34b56c7d8ef9ghijklm0n1op2345q
    message: "The front door is open"
    tone: "alert"
    repeat: 1
```

</details>

这会在所选的 SpeakerHub 上先播放警报提示音，然后播放消息。

### YAML 中的选项

- **`target_device`**（`string`，必需）：要在其上播放消息的 SpeakerHub 的设备 ID。
- **`message`**（`string`，必需）：要播放的文本消息。
- **`tone`**（`string`，可选，默认 `tip`）：在消息之前播放的提示音。可选值为 `emergency`、`alert`、`warn` 或 `tip`。
- **`volume`**（`integer`，可选，默认 `8`）：仅用于此消息的音量，介于 0 到 15 之间。
- **`repeat`**（`integer`，可选，默认 `0`）：消息重复播放的次数，介于 0 到 10 之间。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：门未关上时发出通知

当前门保持打开超过两分钟时，此自动化会在你的 YoLink SpeakerHub 上播放语音提醒。

- **触发器**：状态改变
  - **实体**：前门传感器
  - **到**：打开
  - **至少持续**：`00:02:00`
- **动作**：YoLink: 在 SpeakerHub 上播放
  - **SpeakerHub 设备**：你的 SpeakerHub
  - **文本消息**：`The front door is open`
  - **提示音**：Alert

<details>
<summary>播报门未关的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Announce front door left open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
      for:
        minutes: 2
  actions:
    - action: yolink.play_on_speaker_hub
      data:
        target_device: 12a34b56c7d8ef9ghijklm0n1op2345q
        message: "The front door is open"
        tone: "alert"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
