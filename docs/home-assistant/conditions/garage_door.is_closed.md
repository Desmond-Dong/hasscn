---
title: 车库门已关闭
condition: garage_door.is_closed
domain: garage_door
description: 测试一扇或多扇车库门是否已关闭。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - garage_door.is_open
search: false
---

# 车库门已关闭

当一扇或多扇目标车库门当前已关闭时，**车库门已关闭**条件通过。当自动化只有在车库门关闭后才应继续时，可使用此条件。

此条件适用于依赖车库门关闭的安全检查和例行流程，例如仅在开口封闭后才布防警报或开启温控。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **车库门已关闭**。
5. 选择要检查的对象。在 **按目标** 下（参见 [目标](#targets)），选择车库门所在的区域，例如车库或车道。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过如果** 下（参见 [多目标时的行为](#behavior-with-multiple-targets)），选择 **任一** 或 **全部**。
7. 在 **至少持续** 下，输入条件通过前车库门必须保持关闭的时长。
8. 选择 **保存**。

### 界面中的选项

- **`Condition passes if`**：当以多扇车库门为目标时，控制结果的组合方式。选择 **任一**，则至少一扇目标车库门关闭时通过；选择 **全部**，则仅当所有目标车库门都关闭时才通过。
- **`For at least`**：条件通过前车库门必须保持关闭的时长。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件引用为 `garage_door.is_closed`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: garage_door.is_closed
  target:
    entity_id: cover.garage_door
```

</details>

当 `cover.garage_door` 当前已关闭时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当以多扇车库门为目标时，控制结果的组合方式。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：条件通过前车库门必须保持关闭的时长。有关所有可接受格式的列表，请参阅 [自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 garage door sensor or motorized garage door。

- **实体**：一个特定的 garage door sensor or motorized garage door，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 garage door sensor or motorized garage door。
- **区域**：某个房间或区域中的每个 garage door sensor or motorized garage door。
- **楼层**：某个楼层上的每个 garage door sensor or motorized garage door。
- **标签**：共享某个标签的每个 garage door sensor or motorized garage door。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 garage door sensor or motorized garage door。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 目标必须是具有车库门设备类别的车库门门磁传感器，或具有车库设备类别的车库门窗帘（cover）。

- 处于 `unavailable` 或 `unknown` 状态的 Garage doors 会被跳过。使用 **Any** 时，只要其他目标 garage doors 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 garage doors 都匹配，条件才通过。如果所有目标 garage doors 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅当车库门已关闭 10 分钟时才布防车库警报

如果你已单独创建了就寝 辅助元素，此自动化会等待该辅助元素开启，然后检查车库门是否已保持关闭 10 分钟，之后才布防警报。

- **触发器**：状态变化
  - **实体**：就寝模式辅助元素
  - **变为**：开启
- **条件**：车库门已关闭
  - **目标**：车库门
  - **至少持续**：00:10:00
- **动作**：布防警报（离家）

<details>
<summary>门保持关闭后布防车库警报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Arm the garage alarm only when the garage door has been closed for 10 minutes"
  triggers:
    - trigger: state
      entity_id: input_boolean.bedtime_mode
      to: "on"
  conditions:
    - condition: garage_door.is_closed
      target:
        entity_id: cover.garage_door
      options:
        for: "00:10:00"
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.garage_alarm
```

</details>

</details>

### 自动化：仅当车库门已关闭 5 分钟时才启动车库风扇

如果你使用风扇来清除车库中的热量或废气，此自动化会等待车库门关闭 5 分钟后再启动风扇。

- **触发器**：时间
- **条件**：车库门已关闭
  - **目标**：车库门
  - **至少持续**：00:05:00
- **动作**：开启开关

<details>
<summary>门关闭后启动车库风扇的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start the garage fan after the garage door has been closed for 5 minutes"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: garage_door.is_closed
      target:
        entity_id: binary_sensor.garage_door_contact
      options:
        for: "00:05:00"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.garage_fan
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



- [车库门处于打开状态](/home-assistant/conditions/garage_door.is_open/)：测试一个或多个车库门是否处于打开状态。
