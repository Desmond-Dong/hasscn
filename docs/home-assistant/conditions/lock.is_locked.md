---
title: 锁已上锁
condition: lock.is_locked
domain: lock
description: 测试一个或多个锁是否已上锁。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - lock.is_unlocked
search: false
---

# 锁已上锁

**锁已上锁**条件可帮助您检查锁当前是否处于安全状态。当自动化应仅在门已上锁后才继续执行时使用它，例如布防警报或关闭入口附近的设备。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 选择您要检查的内容。在 **By target** 下（参见[目标](#targets)），选择您的锁所在的区域，例如前门或车库入口。您也可以选择楼层、设备、特定实体（entity）或标签。
5. 从该目标显示的条件中，选择 **Lock is locked**。
6. 在 **Condition passes if** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Any** 或 **All**，以控制针对多个锁时检查的行为方式。
7. 在 **For at least** 下，设置锁必须保持上锁多长时间条件才通过。
8. 选择 **Save**。

### 用户界面中的选项

- **`Condition passes if`**（可选）：当针对多个锁时，控制结果的组合方式。选择 **Any** 表示只要至少一个目标锁已上锁即通过，或选择 **All** 表示仅当所有目标锁都已上锁时才通过。
- **`For at least`**（可选）：锁必须保持上锁多长时间条件才通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `lock.is_locked`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: lock.is_locked
  target:
    entity_id: lock.front_door
```

</details>

当 `lock.front_door` 当前已上锁时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当针对多个锁时，控制结果的组合方式。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：锁必须保持上锁多长时间条件才通过。接受时长值，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 lock 实体。

- **实体**：一个特定的 lock 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 lock 实体。
- **区域**：某个房间或区域中的每个 lock 实体。
- **楼层**：某个楼层上的每个 lock 实体。
- **标签**：共享某个标签的每个 lock 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 lock 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 背景知识

- 处于 `unavailable` 或 `unknown` 状态的 Locks 会被跳过。使用 **Any** 时，只要其他目标 locks 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 locks 都匹配，条件才通过。如果所有目标 locks 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 当您想避免因短暂的状态变化而触发操作时，请使用 **For at least**。
- 要检查门是否未上锁，请使用[锁已解锁](/home-assistant/conditions/lock.is_unlocked/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅当所有外门锁都已上锁时才布防警报

在夜间布防房屋之前，您可能希望进行最后一次检查，确保每扇外门都已锁好。此自动化在就寝时间运行，并且仅在所有目标锁都已上锁时才布防警报。

- **触发器**：时间：23:00
- **条件**：锁已上锁
- **目标**：外门锁（按标签）
- **Condition passes if**：All
- **For at least**：00:00:00
- **动作**：离家模式布防警报

<details>
<summary>检查所有外门锁的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Arm the alarm only when all locks are locked"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: lock.is_locked
      target:
        label_id: outside_locks
      options:
        behavior: all
        for: "00:00:00"
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home_alarm
```

</details>

</details>

### 自动化：前门上锁 5 分钟后关闭门廊灯

当前门已上锁一段时间后，您可能不再需要门廊灯了。此自动化每天晚上进行检查，并在门保持上锁 5 分钟后关闭灯光。

- **触发器**：时间模式：每 5 分钟
- **条件**：锁已上锁
- **目标**：前门锁
- **Condition passes if**：Any
- **For at least**：00:05:00
- **条件**：太阳已落山
- **动作**：关闭灯光
  - **目标**：门廊灯

<details>
<summary>关闭门廊灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off the porch light after the door stays locked"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  conditions:
    - condition: lock.is_locked
      target:
        entity_id: lock.front_door
      options:
        behavior: any
        for: "00:05:00"
    - condition: sun.is_set
  actions:
    - action: light.turn_off
      target:
        entity_id: light.porch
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



- [锁处于未锁定状态](/home-assistant/conditions/lock.is_unlocked/)：测试一个或多个锁是否处于未锁定状态。
