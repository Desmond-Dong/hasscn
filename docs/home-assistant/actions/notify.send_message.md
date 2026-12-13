---
title: 发送通知消息
action: notify.send_message
domain: notify
description: 向一个或多个 notify 实体发送通知消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - notify.persistent_notification
  - notify.notify
search: false
---

# 发送通知消息

**发送通知消息**动作会向一个或多个 notify 实体 发送消息。当你希望自动化或脚本向手机、浏览器、扬声器或其他提供 notify 实体的通知目标发送消息时，可以使用它。

这是 notify 实体的推荐动作。它让你可以像选择其他 Home Assistant 实体一样选择目标：按实体、设备、区域（area）、楼层或标签。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送通知：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果你正在设置新的自动化，请在**当…时**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择你想要控制的对象。在**按目标**下（参见[目标](#targets)），选择应接收消息的 notify 实体、设备、区域、楼层或标签。
6. 在该目标显示的动作中，选择**发送通知消息**。
7. 在**消息**中，输入通知文本。
8. _可选_：在**标题**中，如果所选的 notify 实体支持标题，则输入通知的标题。
9. 选择**保存**。

### UI 中的选项

- **`Message`**（必需）：你的通知消息。
- **`Title`**（可选）：通知消息的标题。此字段仅对支持通知标题的 notify 实体显示。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `notify.send_message`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: notify.send_message
  target:
    entity_id: notify.my_device
  data:
    message: "The garage door has been open for 10 minutes."
```

</details>

这会将消息发送到 `notify.my_device`。

### YAML 中的选项

- **`message`**（`string`，必需）：Your notification message.
- **`title`**（`string`，可选）：Title for your notification message. This field is used only by notify entities that support notification titles.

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

## 了解更多

- 此动作以 notify 实体为目标。如果某个集成仍然只提供旧版 notify 动作，请改用该集成的动作。
- **标题**字段仅对支持标题的 notify 实体可用。如果目标不支持标题，Home Assistant 将发送不带标题的消息。
- 消息发送后，notify 实体的状态会更新为消息最后一次发送的日期和时间。
- 如果想在 Home Assistant 界面中显示通知，请使用[发送持久通知](/home-assistant/actions/notify.persistent_notification/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：车库门保持打开时发送通知

如果车库门保持打开 10 分钟，则向你的手机发送一条消息。

- **触发器**：状态改变
  - **实体**：车库门（`binary_sensor.garage_door`）
  - **到**：On
  - **持续至少**：00:10:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：车库门已打开 10 分钟。

<details>
<summary>车库门通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the garage door stays open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.garage_door
      to: "on"
      for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The garage door has been open for 10 minutes.
```

</details>

</details>

### 自动化：有人到家时发送通知

当天黑后有人到家时，向你的设备发送一条简短消息。

- **触发器**：状态改变
  - **实体**：Paulus（`person.paulus`）
  - **到**：Home
- **条件**：太阳已落山
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：Paulus 到家了。

<details>
<summary>到家通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when Paulus arrives home after dark"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: home
  conditions:
    - condition: sun.is_set
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Paulus arrived home."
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



- [发送持久通知](/home-assistant/actions/notify.persistent_notification/)：发送一条在通知面板中可见的通知。




- [发送通知](/home-assistant/actions/notify.notify/)：向选定的目标发送通知消息。
