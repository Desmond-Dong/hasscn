---
title: 发送消息
action: prowl.send_message
domain: prowl
description: 发送 Prowl 推送通知。可选择设置优先级以及一个在选中通知时打开的 URL。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.11
related_actions:
  - notify.send_message
search: false
---

# 发送消息

**发送消息**动作通过 Prowl 向您的 iOS 设备发送推送通知。您可以设置通知的优先级，并附加一个在您于 Prowl 应用中选中该通知时打开的 URL。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送通知：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的内容。在 **By target** 下（参见[目标](#targets)），选择您想要向其发送消息的 Prowl 通知实体。
6. 从该目标显示的动作中，选择 **Send message**。
7. 在 **Message** 中，输入通知的消息内容。
8. 可选地，输入 **Title**、选择 **Priority** 或输入 **URL**。
9. 选择 **Save**。

### UI 中的选项

- **`Title`**（可选）：通知的标题（事件）。默认为 **Home Assistant**。
- **`Message`**（必需）：通知的消息正文。
- **`Priority`**（可选）：通知的优先级。可能的值为 **Very low**、**Moderate**、**Normal**、**High** 和 **Emergency**。默认为 **Normal**。紧急通知可能会绕过免打扰时段，具体取决于 Prowl 应用中的设置。
- **`URL`**（可选）：在 Prowl 应用中选中通知时打开的 URL。接受 Prowl 应用可以打开的任何 URL，包括应用 URL scheme（如 `shortcuts://`），最多 512 个字符。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `prowl.send_message`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: prowl.send_message
  target:
    entity_id: notify.prowl
  data:
    title: "Reminder"
    message: "Have you considered frogs?"
```

</details>

### YAML 中的选项

- **`title`**（`string`，可选）：通知的标题（事件）。默认为 `Home Assistant`。
- **`message`**（`string`，必需）：通知的消息正文。
- **`priority`**（`string`，可选）：通知的优先级。可能的值为 `very_low`、`moderate`、`normal`、`high` 和 `emergency`。默认为 `normal`。紧急通知可能会绕过免打扰时段，具体取决于 Prowl 应用中的设置。
- **`url`**（`string`，可选）：在 Prowl 应用中选中通知时打开的 URL。接受 Prowl 应用可以打开的任何 URL，包括应用 URL scheme（如 `shortcuts://`），最多 512 个字符。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 notify 实体 运行动作。

- **实体**：一个特定的 notify 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 notify 实体。
- **区域**：某个房间或区域中的所有 notify 实体。
- **楼层**：某个楼层上的所有 notify 实体。
- **标签**：共享某个标签的所有 notify 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 notify 实体。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：前门打开时发送高优先级通知

当前门打开时，发送一条链接到您的 Home Assistant 实例的高优先级 Prowl 通知。将 `https://homeassistant.example.com/` 替换为您自己的 Home Assistant 实例的 URL，例如其外部 URL，这样即使您不在家，链接也能正常工作。

- **触发器**：门被打开
  - **目标**：前门（`binary_sensor.front_door`）
- **动作**：发送消息
  - **目标**：Prowl（`notify.prowl`）
  - **优先级**：High
  - **URL**：`https://homeassistant.example.com/`

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Prowl: front door opened"
  triggers:
    - trigger: door.opened
      target:
        entity_id: binary_sensor.front_door
  actions:
    - action: prowl.send_message
      target:
        entity_id: notify.prowl
      data:
        title: "Front door"
        message: "The front door was opened."
        priority: high
        url: "https://homeassistant.example.com/"
```

</details>

</details>

### 自动化：检测到水时发送紧急通知

当漏水传感器检测到水时，发送一条紧急 Prowl 通知。根据您的 Prowl 应用设置，紧急通知可以绕过免打扰时段，因此即使在夜间您也会收到警报。

- **触发器**：状态
  - **实体**：厨房漏水传感器（`binary_sensor.kitchen_leak`）
  - **到**：Wet
- **动作**：发送消息
  - **目标**：Prowl（`notify.prowl`）
  - **优先级**：Emergency

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Prowl: water leak detected"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_leak
      to: "on"
  actions:
    - action: prowl.send_message
      target:
        entity_id: notify.prowl
      data:
        title: "Water leak"
        message: "Water was detected by the kitchen leak sensor."
        priority: emergency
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



- [发送通知消息](/home-assistant/actions/notify.send_message/)：向一个或多个 notify 实体发送通知消息。
