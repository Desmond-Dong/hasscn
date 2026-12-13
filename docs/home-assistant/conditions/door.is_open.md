---
title: 门处于打开状态
condition: door.is_open
domain: door
description: 测试一扇或多扇门是否处于打开状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - door.is_closed
search: false
---

# 门处于打开状态

当一扇或多扇目标门当前处于打开状态时，**门处于打开状态**条件通过。当自动化只有在自动化运行的那一刻门仍处于打开状态才应继续时，请使用此条件。

此条件适用于提醒、安全检查，以及当前门、庭院门或后门尚未关闭时应当停止或提醒你的例行程序。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或者选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **门处于打开状态**。
5. 选择你想要检查的内容。在 **按目标** 下（参见 [目标](#targets)），选择你的门所在的区域，例如你的玄关或走廊。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过如果** 下（参见 [多个目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入在条件通过之前门必须保持打开状态的时长。
8. 选择 **保存**。

### 界面中的选项

- **`Condition passes if`**：当以多扇门为目标时，控制结果的组合方式。选择 **任意**，只要至少有一扇目标门处于打开状态即通过；选择 **全部**，则仅当所有目标门都处于打开状态时才通过。
- **`For at least`**：在条件通过之前，门必须保持打开状态的时长。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件称为 `door.is_open`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: door.is_open
  target:
    entity_id: binary_sensor.patio_door
```

</details>

当 `binary_sensor.patio_door` 当前处于打开状态时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：When multiple doors are targeted, controls how results combine. Accepts `all` or `any`.
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：How long the door must have stayed open before the condition passes. For a list of all accepted formats, refer to [Durations in automations and scripts](/home-assistant/docs/automation/durations/).

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 door sensor or motorized door。

- **实体**：一个特定的 door sensor or motorized door，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 door sensor or motorized door。
- **区域**：某个房间或区域中的每个 door sensor or motorized door。
- **楼层**：某个楼层上的每个 door sensor or motorized door。
- **标签**：共享某个标签的每个 door sensor or motorized door。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 door sensor or motorized door。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 目标必须是具有门设备类别的接触传感器或遮盖设备。
- 车库门有各自的条件。要检查车库门是否处于打开状态，请使用 [车库门处于打开状态](/home-assistant/conditions/garage_door.is_open/)。

- 处于 `unavailable` 或 `unknown` 状态的 Doors 会被跳过。使用 **Any** 时，只要其他目标 doors 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 doors 都匹配，条件才通过。如果所有目标 doors 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：就寝时若有任何外门仍处于打开状态则提醒你

如果你已创建一个用于标记就寝时间的辅助元素，此自动化可以使用它来检查是否有任何外门仍处于打开状态。如果有，Home Assistant 会发送通知，而不是让你之后才发现。

- **触发器**：状态改变
  - **实体**：就寝模式辅助元素
  - **变为**：开启
- **条件**：门处于打开状态
  - **目标**：前门、庭院门和后门
  - **条件通过如果**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>就寝时检查门的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Warn if a door is open at bedtime"
  triggers:
    - trigger: state
      entity_id: input_boolean.bedtime_mode
      to: "on"
  conditions:
    - condition: door.is_open
      target:
        entity_id:
          - binary_sensor.front_door
          - binary_sensor.patio_door
          - binary_sensor.back_door
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "A door is still open"
        message: "Check the front door, patio door, or back door before bed."
```

</details>

</details>

### 自动化：离家时若后门仍处于打开状态则提醒你

当 Frenck 离家时，此自动化会检查后门是否仍处于打开状态。如果是，Home Assistant 会发送提醒，以便 Frenck 在走得太远之前将其关闭。

- **触发器**：离开地理位置区域
  - **目标**：Frenck
  - **区域**：家
- **条件**：门处于打开状态
  - **目标**：后门
  - **条件通过如果**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>离家时检查后门的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Warn if back door is open when leaving home"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.frenck
      options:
        zone: zone.home
  conditions:
    - condition: door.is_open
      target:
        entity_id: binary_sensor.back_door
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Back door is open"
        message: "The back door is still open, and you just left home."
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::




## 相关条件

探索相关条件：



- [门已关闭](/home-assistant/conditions/door.is_closed/)：测试一个或多个门是否已关闭。
