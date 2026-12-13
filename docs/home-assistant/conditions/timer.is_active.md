---
title: 计时器处于活动状态
condition: timer.is_active
domain: timer
description: 测试一个或多个计时器是否处于活动状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - timer.is_idle
  - timer.is_paused
search: false
---

# 计时器处于活动状态

当计时器当前正在倒计时时，**计时器处于活动状态**（Timer is active）条件通过。当你希望自动化（automation）仅在计时器运行期间继续执行时，可以使用它。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择要检查的计时器。你也可以选择区域（area）、楼层、设备（device）或标签。
5. 在为该目标显示的条件中，选择 **计时器处于活动状态**。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置计时器必须保持活动状态多长时间条件才通过。保持默认值则仅检查当前状态。
8. 选择 **保存**。

### 用户界面中的选项

- **`Condition passes if`**：当目标为多个计时器时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标计时器处于活动状态即通过，或选择 **全部** 表示只有所有目标计时器都处于活动状态才通过。
- **`For at least`**：计时器必须保持活动状态多长时间条件才通过。默认为 `00:00:00`。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `timer.is_active`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: timer.is_active
  target:
    entity_id: timer.entryway
```

</details>

当 `timer.entryway` 处于活动状态时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个计时器时，控制结果的组合方式。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：计时器必须保持活动状态多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 timer 实体。

- **实体**：一个特定的 timer 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 timer 实体。
- **区域**：某个房间或区域中的每个 timer 实体。
- **楼层**：某个楼层上的每个 timer 实体。
- **标签**：共享某个标签的每个 timer 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 timer 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 了解更多

- 处于 `paused` 或 `idle` 状态的计时器不算作活动状态。

- 处于 `unavailable` 或 `unknown` 状态的 Timers 会被跳过。使用 **Any** 时，只要其他目标 timers 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 timers 都匹配，条件才通过。如果所有目标 timers 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 这里的 **至少持续** 选项检查计时器是否已额外保持活动状态一段时间。如果你想在倒计时结束时执行动作（action），请改用[计时器已结束](/home-assistant/triggers/timer.finished/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：如果淋浴后计时器仍在运行，则关闭浴室风扇

如果你设置了一个计时器，让浴室风扇在淋浴后继续运行，那么当你打开浴室窗户时，此自动化会关闭风扇，但前提是该计时器仍处于活动状态。如果计时器已经结束或被取消，条件将不通过，风扇保持原样。

- **触发器**：状态已更改
  - **实体**：浴室窗户传感器
  - **到**：打开
- **条件**：计时器处于活动状态
  - **目标**：浴室风扇计时器
- **条件通过条件**：任意
- **动作**：关闭风扇

<details>
<summary>定时器运行期间关闭浴室风扇的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off the bathroom fan if the post-shower timer is still running"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bathroom_window
      to: "on"
  conditions:
    - condition: timer.is_active
      target:
        entity_id: timer.bathroom_fan
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.bathroom
```

</details>

</details>

### 自动化：在到达计时器处于活动状态期间保持门廊灯开启

在日落时运行此自动化，这样只有当你的到达计时器仍在倒计时时，门廊灯才会亮起。

- **触发器**：日落
- **条件**：计时器处于活动状态
  - **目标**：到达计时器
- **条件通过条件**：任意
- **动作**：打开灯

<details>
<summary>定时器运行期间保持门廊灯开启的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Keep the porch light on while the arrival timer is active"
  triggers:
    - trigger: sun.sunset
  conditions:
    - condition: timer.is_active
      target:
        entity_id: timer.arrival
  actions:
    - action: light.turn_on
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



- [计时器处于空闲状态](/home-assistant/conditions/timer.is_idle/)：测试一个或多个计时器是否处于空闲状态。




- [计时器已暂停](/home-assistant/conditions/timer.is_paused/)：测试一个或多个计时器是否处于暂停状态。
