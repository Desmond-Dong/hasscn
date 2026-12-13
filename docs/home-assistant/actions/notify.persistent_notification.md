---
title: 发送持久通知
action: notify.persistent_notification
domain: notify
description: 发送一条在通知面板中可见的通知。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - notify.send_message
  - notify.notify
search: false
---

# 发送持久通知

**发送持久通知**动作会在 Home Assistant 界面中显示一条通知。适用于您希望在 Home Assistant 中保持可见、直到有人将其关闭的消息。

持久通知适用于本地提醒、维护消息以及其他应保留在通知面板中的信息。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送持久通知：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择**发送持久通知**。
6. 在**消息**中输入通知文本。
7. _可选_：在**标题**中输入通知的标题。
8. _可选_：在**数据**中添加集成特定的数据，例如通知 ID。
9. 选择**保存**。

### 界面中的选项

- **`Message`**（必需）：通知的消息正文。
- **`Title`**（可选）：通知的标题。
- **`Data`**（可选）：通知的附加数据。您可以包含 `notification_id` 来更新现有通知，而不是创建新通知。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `notify.persistent_notification`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: notify.persistent_notification
  data:
    title: "Reminder"
    message: "Check the laundry."
```

</details>

这会在 Home Assistant 通知面板中显示一条通知。

### YAML 中的选项

- **`message`**（`string`，必需）：通知的消息正文。
- **`title`**（`string`，可选）：通知的标题。
- **`data`**（`map`，可选）：通知的附加数据。您可以包含 `notification_id` 来更新现有通知，而不是创建新通知。

## 了解更多

- 持久通知显示在 Home Assistant 通知面板中，而不是作为手机或浏览器上的推送通知。
- 持久通知会一直可见，直到有人将其关闭，或其他动作更新或移除它。
- 如果您在 `data` 中包含 `notification_id`，Home Assistant 会更新具有该 ID 的现有通知，而不是创建新通知。
- 要向通知（notify）实体发送消息，请使用[发送通知消息](/home-assistant/actions/notify.send_message/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：检测到漏水时显示通知

当漏水传感器检测到水分时，在 Home Assistant 中显示一条通知。

- **触发器**：状态改变
  - **实体**：厨房漏水传感器（`binary_sensor.kitchen_leak`）
  - **到**：On
- **动作**：发送持久通知
  - **标题**：检测到漏水
  - **消息**：厨房漏水传感器检测到水分。

<details>
<summary>漏水通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Show a kitchen leak notification"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_leak
      to: "on"
  actions:
    - action: notify.persistent_notification
      data:
        title: "Water leak detected"
        message: "The kitchen leak sensor detected moisture."
```

</details>

</details>

### 自动化：保持一条漏水通知持续更新

如果漏水传感器报告有水分，则使用相同的通知 ID 显示或更新一条持久通知。

- **触发器**：状态改变
  - **实体**：厨房漏水传感器（`binary_sensor.kitchen_leak`）
  - **到**：On
- **动作**：发送持久通知
  - **标题**：检测到漏水
  - **消息**：厨房漏水传感器检测到水分。
  - **数据**：`notification_id: kitchen_leak`

<details>
<summary>更新一条漏水通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Show a kitchen leak notification"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_leak
      to: "on"
  actions:
    - action: notify.persistent_notification
      data:
        title: "Water leak detected"
        message: "The kitchen leak sensor detected moisture."
        data:
          notification_id: kitchen_leak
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




- [发送通知](/home-assistant/actions/notify.notify/)：向选定的目标发送通知消息。
