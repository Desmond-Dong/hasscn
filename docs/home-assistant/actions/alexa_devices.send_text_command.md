---
title: 发送文本命令
action: alexa_devices.send_text_command
domain: alexa_devices
description: 向 Alexa 设备发送文本命令，就像你亲口说出一样。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - alexa_devices.send_sound
  - alexa_devices.send_info_skill
search: false
---

# 发送文本命令

通过此动作，你可以使用文本命令来控制 Alexa，而无需对它说话。任何你原本可以口头询问的内容，比如询问时间、调节音量，或控制其他与 Alexa 关联的设备，都可以以文本形式发送。

在自动化中使用它，可以触发那些尚未通过专用 Home Assistant 实体提供的 Alexa 例程和功能。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果你正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Alexa Devices: 发送文本命令**。
6. 选择应执行该命令的设备。
7. 在 **Alexa 文本命令**字段中，输入你想要发送的命令。
8. 选择**保存**。

### 用户界面中的选项

- **`Device`**：应执行该命令的 Alexa 设备。
- **`Alexa text command`**：要发送的命令，按照你口头说出时的写法书写，例如“what's the time”。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `alexa_devices.send_text_command`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alexa_devices.send_text_command
  data:
    device_id: 037d79c1af96c67ba57ebcae560fb18e
    text_command: "what's the time"
```

</details>

这会让所选的 Alexa 设备做出回应，就像你询问了它时间一样。

### YAML 中的选项

- **`device_id`**（`string`，必需）：应执行该命令的 Alexa 设备的 ID。
- **`text_command`**（`string`，必需）：要发送的命令，按照你口头说出时的写法书写，例如“what's the time”。

## 了解更多

- 该命令的行为与口头请求完全相同，因此 Alexa 能通过语音完成的任何操作在这里都应该有效。
- 一些常见用途包括设置音量（`volume 7`）、控制与 Alexa 关联的设备（`turn study lights off`）以及播放媒体（`play BBC Radio 6`）。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：按下按钮时播报时间

让 Alexa 设备在你按下仪表盘按钮时告诉你时间。

- **触发器**：状态改变
  - **实体**：询问时间辅助元素
- **动作**：Alexa Devices: 发送文本命令

<details>
<summary>播报时间的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Ask Alexa for the time"
  triggers:
    - trigger: state
      entity_id: input_button.ask_time
  actions:
    - action: alexa_devices.send_text_command
      data:
        device_id: 037d79c1af96c67ba57ebcae560fb18e
        text_command: "what's the time"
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



- [播放声音](/home-assistant/actions/alexa_devices.send_sound/)：在设备上播放内置的 Alexa 声音之一。




- [发送信息技能命令](/home-assistant/actions/alexa_devices.send_info_skill/)：运行 Alexa 内置的信息技能，例如日期、天气或笑话。
