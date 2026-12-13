---
title: 卫星空闲
condition: assist_satellite.is_idle
domain: assist_satellite
description: 测试一个或多个 Assist 卫星是否空闲。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - assist_satellite.is_listening
  - assist_satellite.is_processing
  - assist_satellite.is_responding
search: false
---

# 卫星空闲

当目标 Assist 卫星 实体 当前处于空闲状态时，**卫星空闲**条件通过。这意味着该卫星已结束任何正在进行的语音管道运行，正在安静地等待下一个唤醒词。

当您希望自动化仅在卫星当前没有忙于语音交互时才继续运行时，可以使用此条件。例如，您可以对一条播报进行门控，使其仅在卫星尚未处于对话中时才传达；在运行计划管道测试之前确认所有卫星均空闲；或仅在上一次语音会话完全结束后才允许后续动作继续。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分，选择 **添加条件**。
4. 选择您要检查的对象。在 **按目标** 下，选择卫星所在的区域，例如客厅或厨房。您也可以选择楼层、设备、特定实体或标签，如[目标](#targets)中所述。
5. 从该目标显示的条件中，选择 **卫星空闲**。
6. 在 **条件通过如果** 下，选择 **任意** 或 **全部**，以控制当目标为多个卫星时该检查的行为，如[行为](#behavior-with-multiple-targets)中所述。
7. 在 **至少持续** 下，设置条件通过前卫星必须保持空闲的时长。保留为零以立即通过。
8. 选择 **保存**。

### UI 中的选项

- **`Condition passes if`**（可选）：When multiple satellites are targeted, controls how results combine. Pick **Any** to pass if at least one targeted satellite is idle, or **All** to pass only when every targeted satellite is idle.
- **`For at least`**（可选）：How long the satellite must have been idle before the condition passes. Set to zero to pass immediately. Useful to confirm that a satellite has fully settled before acting.

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件称为 `assist_satellite.is_idle`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: assist_satellite.is_idle
  target:
    entity_id: assist_satellite.living_room
```

</details>

当 `assist_satellite.living_room` 当前空闲时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：When multiple satellites are targeted, controls how results combine. Accepts `all` or `any`.
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：Duration the satellite must have been idle before the condition passes. Accepts a duration string like `00:00:05` for 5 seconds. For a list of all accepted formats, refer to [Durations in automations and scripts](/home-assistant/docs/automation/durations/).

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 assist_satellite 实体。

- **实体**：一个特定的 assist_satellite 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 assist_satellite 实体。
- **区域**：某个房间或区域中的每个 assist_satellite 实体。
- **楼层**：某个楼层上的每个 assist_satellite 实体。
- **标签**：共享某个标签的每个 assist_satellite 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 assist_satellite 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 未配置唤醒词引擎的卫星将永久保持 **空闲** 状态，直到管道被外部触发。在这种情况下，此条件将始终通过。

- 处于 `unavailable` 或 `unknown` 状态的 Satellites 会被跳过。使用 **Any** 时，只要其他目标 satellites 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 satellites 都匹配，条件才通过。如果所有目标 satellites 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 使用 **至少持续** 选项可在执行前添加短暂延迟，例如 5 秒。这可避免在管道运行后卫星尚未完全稳定时动作就触发的竞态条件。
- 要检查其他管道状态，请使用[卫星正在聆听](/home-assistant/conditions/assist_satellite.is_listening/)、[卫星正在处理](/home-assistant/conditions/assist_satellite.is_processing/)或[卫星正在响应](/home-assistant/conditions/assist_satellite.is_responding/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：对节能播报进行门控，使其仅在所有卫星空闲时才传达

此自动化仅当家中每个卫星均确认空闲时才传达每日节能提示。它可避免打断正在进行的语音会话，否则您需要重复命令，浪费一次完整的管道运行计算和网络资源。

- **触发器**：时间：20:00
- **条件**：卫星空闲
  - **目标**：所有 Assist 卫星（按标签）
  - **条件通过如果**：全部
- **动作**：在卫星上播报
  - **目标**：所有 Assist 卫星（按标签）

<details>
<summary>仅在所有卫星空闲时才传达节能播报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Deliver energy tip only when all satellites are idle"
  triggers:
    - trigger: time
      at: "20:00:00"
  conditions:
    - condition: assist_satellite.is_idle
      target:
        label_id: assist_satellites
      options:
        behavior: all
        for: "00:00:05"
  actions:
    - action: assist_satellite.announce
      target:
        label_id: assist_satellites
      data:
        message: >
          Evening reminder: turn off lights and devices you are not using
          to save energy overnight.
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



- [卫星正在监听](/home-assistant/conditions/assist_satellite.is_listening/)：测试一个或多个 Assist 卫星是否正在监听语音命令。




- [卫星正在处理](/home-assistant/conditions/assist_satellite.is_processing/)：检查一个或多个 Assist 卫星是否正在处理语音命令。




- [卫星正在响应](/home-assistant/conditions/assist_satellite.is_responding/)：测试一个或多个 Assist 卫星是否正在播放响应。
