---
title: 打开
action: alert.turn_on
domain: alert
description: 移除警报的确认状态，使其重新发送通知。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - alert.turn_off
  - alert.toggle
search: false
---

# 打开

使用此动作可以撤销对[警报](/home-assistant/integrations/alert/)的确认。如果警报所警告的问题仍然存在，警报将重新发送通知。

警报会恢复为 `on` 状态。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中重新打开警报：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Alert: Turn on**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择该警报。您也可以选择一个区域、设备或标签。
7. 选择 **保存**。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `alert.turn_on`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: alert.turn_on
  target:
    entity_id: alert.garage_door
```

</details>

这会重新打开 `alert.garage_door` 警报。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 alert 实体 运行动作。

- **实体**：一个特定的 alert 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 alert 实体。
- **区域**：某个房间或区域中的所有 alert 实体。
- **楼层**：某个楼层上的所有 alert 实体。
- **标签**：共享某个标签的所有 alert 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 alert 实体。

## 了解更多

- 通知会在下一个计划提醒时间恢复，而不是立即恢复。
- 如果警报未处于活动状态，此动作没有任何效果。
- 要使警报静音，请使用[关闭](/home-assistant/actions/alert.turn_off/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：离开时重新打开警报

您在家时确认了车库门警报。当您离开时，如果门仍然开着，您希望再次收到提醒。

- **触发器**：离开地理区域（Zone left）
  - **目标**：您
  - **地理区域**：Home
- **动作**：Alert: Turn on
  - **目标**：车库门警报

<details>
<summary>离开时重新打开警报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn the garage door alert back on when I leave"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: alert.turn_on
      target:
        entity_id: alert.garage_door
```

</details>

</details>

### 自动化：就寝时重新打开已确认的警报

如果您在白天确认了车库门警报，而晚上门仍然开着，此自动化会在 22:00 重新打开警报。

- **触发器**：时间
  - **在时间**：22:00
- **条件**：状态
  - **实体**：车库门警报
  - **状态**：Off
- **动作**：Alert: Turn on
  - **目标**：车库门警报

<details>
<summary>就寝时重新打开警报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn the garage door alert back on at bedtime"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: state
      entity_id: alert.garage_door
      state: "off"
  actions:
    - action: alert.turn_on
      target:
        entity_id: alert.garage_door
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



- [关闭](/home-assistant/actions/alert.turn_off/)：确认一个警报，使其停止发送通知。




- [切换](/home-assistant/actions/alert.toggle/)：确认提醒，如果该提醒已被确认，则取消确认。
