---
title: 发送通知
action: notify.notify
domain: notify
description: 向选定的目标发送通知消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - notify.send_message
  - notify.persistent_notification
search: false
---

# 发送通知

**发送通知**动作通过旧版 notify 动作发送消息。当某个 notify 集成尚未迁移到 notify 实体（entity），或者现有自动化仍在使用通用的 `notify.notify` 动作时，可以使用它。

如果可能，请选择一个特定的 notify 实体，并改用[发送通知消息](/home-assistant/actions/notify.send_message/)。明确的目标能让消息的去向更清晰。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中发送通知：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择**发送通知**。
6. 在**消息**中输入通知文本。
7. _可选_：在**标题**中输入通知的标题。
8. _可选_：如果 notify 集成支持这些字段，可以使用**目标**或**数据**。
9. 选择**保存**。

### UI 中的选项

- **`Message`**（必需）：通知的消息正文。
- **`Title`**（可选）：通知的标题。
- **`Target`**（可选）：某些集成允许您指定哪些接收者会收到通知。支持情况和可接受的值取决于 notify 集成。
- **`Data`**（可选）：为提供扩展通知功能的集成提供的附加数据。支持情况和可接受的值取决于 notify 集成。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `notify.notify`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: notify.notify
  data:
    message: "The garage door has been open for 10 minutes."
```

</details>

这会通过 Home Assistant 找到的第一个 notify 动作发送消息。

### YAML 中的选项

- **`message`**（`string`，必需）：通知的消息正文。
- **`title`**（`string`，可选）：通知的标题。
- **`target`**（`list`，可选）：可选的接收目标。支持情况和可接受的值取决于 notify 集成。
- **`data`**（`map`，可选）：为提供扩展通知功能的集成提供的附加数据。支持情况和可接受的值取决于 notify 集成。

## 值得了解

- `notify.notify` 是 Home Assistant 找到的第一个 notify 动作的简写。它可能不会把消息发送到您期望的地方。
- 如果有可用的特定动作，例如配合 notify 实体使用的 `notify.send_message`，请优先使用。
- `target` 和 `data` 字段因集成而异。添加它们之前，请查阅您所使用的 notify 集成的文档。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：发送通用提醒通知

每个工作日早上通过通用 notify 动作发送一条提醒。

- **触发器**：时间：08:00
- **条件**：时间
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **动作**：发送通知
  - **消息**：记得查看今天的日历。

<details>
<summary>工作日提醒通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send a weekday reminder notification"
  triggers:
    - trigger: time
      at: "08:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: notify.notify
      data:
        message: "Remember to check today's calendar."
```

</details>

</details>

### 自动化：检测到移动时发送通用通知

当家中无人时检测到移动，则发送通知。

- **触发器**：状态改变
  - **实体**：走廊移动传感器（`binary_sensor.hall_motion`）
  - **到**：开启
- **条件**：状态
  - **实体**：Paulus（`person.paulus`）
  - **状态**：不在家
- **动作**：发送通知
  - **标题**：检测到移动
  - **消息**：家中无人时检测到走廊有移动。

<details>
<summary>移动通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send a motion notification when nobody is home"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hall_motion
      to: "on"
  conditions:
    - condition: state
      entity_id: person.paulus
      state: not_home
  actions:
    - action: notify.notify
      data:
        title: "Motion detected"
        message: "Hall motion was detected while nobody was home."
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




- [发送持久通知](/home-assistant/actions/notify.persistent_notification/)：发送一条在通知面板中可见的通知。
