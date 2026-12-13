---
title: 门已关闭
condition: gate.is_closed
domain: gate
description: 测试一扇或多扇门是否已关闭。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - gate.is_open
search: false
---

# 门已关闭

当一扇或多扇目标门当前处于关闭状态时，**门已关闭**条件通过。当自动化应仅在门关闭后才继续时，可使用此条件。

此条件适用于安全检查以及仅应在出入口已受保护时才运行的例行流程，例如给住宅布防或启动灌溉。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **门已关闭**。
5. 选择要检查的内容。在 **按目标**（参见[目标](#targets)）下，选择您的门所在的区域，例如您的车道或庭院。您也可以选择楼层、设备、特定实体或标签。
6. 在 **通过条件**（参见[行为](#behavior-with-multiple-targets)）下，选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入条件通过前门必须保持关闭的时间长度。
8. 选择 **保存**。

### 界面中的选项

- **`通过条件`**：当以多扇门为目标时，控制结果如何组合。选择 **任意** 表示至少一扇目标门关闭时通过，或选择 **全部** 表示仅当每扇目标门都关闭时才通过。
- **`至少持续`**：条件通过前门必须保持关闭的时间长度。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件称为 `gate.is_closed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: gate.is_closed
  target:
    entity_id: cover.driveway_gate
```

</details>

当 `cover.driveway_gate` 当前处于关闭状态时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当以多扇门为目标时，控制结果如何组合。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：条件通过前门必须保持关闭的时间长度。有关所有可接受格式的列表，请参阅[自动化与脚本中的持续时间](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 motorized gate。

- **实体**：一个特定的 motorized gate，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 motorized gate。
- **区域**：某个房间或区域中的每个 motorized gate。
- **楼层**：某个楼层上的每个 motorized gate。
- **标签**：共享某个标签的每个 motorized gate。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 motorized gate。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 注意事项

- 目标必须是具有门设备类别的 cover 实体。

- 处于 `unavailable` 或 `unknown` 状态的 Gates 会被跳过。使用 **Any** 时，只要其他目标 gates 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 gates 都匹配，条件才通过。如果所有目标 gates 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅在每扇门都关闭时于夜间给住宅布防

在就寝时，此自动化仅在车道门和庭院门都关闭时才给住宅布防。这样可以避免在出入口仍然开放时给住宅布防。

- **触发器**：时间
- **条件**：门已关闭
   - **目标**：车道门和庭院门
   - **通过条件**：全部
- **动作**：离家布防报警
  - **目标**：家庭报警器

<details>
<summary>仅在所有大门关闭后布防的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Arm the house only when all gates are closed"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: gate.is_closed
      target:
        entity_id:
          - cover.driveway_gate
          - cover.courtyard_gate
      options:
        behavior: all
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home_alarm
```

</details>

</details>

### 自动化：仅在侧门已关闭 5 分钟后启动灌溉

如果早上经常有人从侧门经过，此自动化会等到门保持关闭 5 分钟后才打开灌溉。这有助于避免喷到仍在使用通道的人。

- **触发器**：时间
- **条件**：门已关闭
   - **目标**：侧门
   - **至少持续**：00:05:00
- **动作**：打开开关
  - **目标**：花园灌溉

<details>
<summary>等待启动灌溉的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start irrigation only after the side gate is closed"
  triggers:
    - trigger: time
      at: "06:00:00"
  conditions:
    - condition: gate.is_closed
      target:
        entity_id: cover.side_gate
      options:
        behavior: any
        for: "00:05:00"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.garden_irrigation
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



- [门处于打开状态](/home-assistant/conditions/gate.is_open/)：测试一个或多个门是否处于打开状态。
