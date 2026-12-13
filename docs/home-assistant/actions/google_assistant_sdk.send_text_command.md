---
title: 发送文本命令
action: google_assistant_sdk.send_text_command
domain: google_assistant_sdk
response: optional
description: 将命令作为文本查询发送给 Google Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 发送文本命令

**Google Assistant SDK：发送文本命令** 动作将一个或多个命令作为文本查询发送给 Google Assistant，就像您大声说出这些命令一样。这让您可以使用 Home Assistant 中原本不可用的 Google Assistant 功能，例如控制仅与您的 Google 账号关联的设备。

您可以选择让 Google Assistant 的口头回复在媒体播放器上播放，这对于回答问题的命令很有用，例如让它讲个笑话或查询天气。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送文本命令：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Google Assistant SDK: Send text command**。
6. 输入要发送的 **Command**，并可选地选择一个 **Media player entity** 来播放音频回复。
7. 选择 **Save**。

此动作不支持目标。在界面中，系统不会提示您选择区域、设备、实体或标签。

### 界面中的选项

- **`Command`**（必需）：要发送给 Google Assistant 的一个或多个命令。
- **`Media player entity`**（可选）：用于播放 Google Assistant 音频回复的一个或多个媒体播放器实体。这不会将命令本身定向到该设备。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `google_assistant_sdk.send_text_command`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: google_assistant_sdk.send_text_command
  data:
    command: "turn off kitchen TV"
```

</details>

### YAML 中的选项

- **`command`**（`string`，必需）：要发送给 Google Assistant 的一个或多个命令。
- **`media_player`**（`string`，可选）：用于播放 Google Assistant 音频回复的一个或多个媒体播放器实体。 这不会将命令本身定向到该设备。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

## 须知

- 要控制特定设备，例如将摄像头画面串流到电视，请在文本命令本身中包含设备的名称（以 Google Assistant 所识别的方式）。**Media player entity** 选项仅用于播放音频回复，不会引导命令。
- 您可以在同一对话上下文中发送多个命令，这对于需要后续操作的命令很有用，例如解锁需要 PIN 的门或打开需要 PIN 的窗帘。
- 此动作可以选择返回 Google Assistant 的响应。将它们存储在[响应变量](/home-assistant/docs/automation/action/#action-response-data)中，以便稍后在自动化或脚本中使用。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 在扬声器上播放笑话

让 Google Assistant 讲一个笑话，并在客厅扬声器上播放口头回复。

<details>
<summary>在扬声器上播放笑话的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: google_assistant_sdk.send_text_command
  data:
    command: "tell me a joke"
    media_player: media_player.living_room_speaker
```

</details>

</details>

### 在一次对话中发送多个命令

在同一对话上下文中发送一系列命令，例如打开需要 PIN 的车库门。

<details>
<summary>发送多个命令的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: google_assistant_sdk.send_text_command
  data:
    command:
      - "open the garage door"
      - "1234"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
