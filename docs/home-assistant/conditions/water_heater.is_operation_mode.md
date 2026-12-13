---
title: 热水器运行模式
condition: water_heater.is_operation_mode
domain: water_heater
description: 测试一个或多个热水器是否被设置为特定运行模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - water_heater.is_on
  - water_heater.is_off
  - water_heater.is_target_temperature
search: false
---

# 热水器运行模式

当热水器（water heater）实体 被设置为你选择的某个运行模式时，**热水器运行模式**条件通过。当你希望自动化仅在水热水器处于特定模式（如 **Eco** 或 **Performance**）时运行，可以使用它。

当你针对多个热水器时，条件的 **Condition passes if** 选项控制检查结果的组合方式。你可以要求任意一个目标热水器匹配所选模式，也可以要求所有热水器都匹配。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 **热水器运行模式**：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 选择要检查的内容。在 **By target** 下（参见 [Targets](#targets)），选择热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 在该目标显示的条件中，选择 **热水器运行模式**。
6. 在 **Operation mode** 下，选择一个或多个要检查的模式。仅显示目标热水器支持的模式。
7. 在 **Condition passes if** 下（参见 [Behavior](#behavior-with-multiple-targets)），选择 **Any** 或 **All**。
8. 在 **For at least** 下，输入热水器必须保持所选模式多长时间条件才通过。
9. 选择 **Save**。

### 界面中的选项

- **`Operation mode`**：要检查的运行模式。仅显示目标热水器支持的模式。
- **`Condition passes if`**：当针对多个热水器时，控制结果的组合方式。选择 **Any** 表示至少有一个目标热水器匹配所选模式即通过，选择 **All** 表示只有所有目标热水器都匹配才通过。默认为 **Any**。
- **`For at least`**：热水器必须保持所选模式多长时间条件才通过。默认为 `0`（立即通过）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，**热水器运行模式** 表示为 `water_heater.is_operation_mode`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: water_heater.is_operation_mode
  target:
    entity_id: water_heater.utility_room
  options:
    operation_mode: eco
```

</details>

当 `water_heater.utility_room` 当前处于 `eco` 模式时通过。

要检查多个模式：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: water_heater.is_operation_mode
  target:
    entity_id: water_heater.utility_room
  options:
    operation_mode:
      - eco
      - heat_pump
```

</details>

### YAML 中的选项

- **`operation_mode`**（`[string, list]`，必需）：要检查的运行模式。接受单个模式字符串或模式字符串列表。仅目标热水器支持的模式有效。
- **`behavior`**（`string`，可选，默认 `any`）：当针对多个热水器时，控制结果的组合方式。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：热水器必须保持所选模式多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示等待 5 分钟。有关所有可接受格式的列表，请参阅 [Durations in automations and scripts](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 water_heater 实体。

- **实体**：一个特定的 water_heater 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 water_heater 实体。
- **区域**：某个房间或区域中的每个 water_heater 实体。
- **楼层**：某个楼层上的每个 water_heater 实体。
- **标签**：共享某个标签的每个 water_heater 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 water_heater 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 良好须知

- 可用的运行模式取决于设备。Home Assistant 仅显示目标热水器支持的模式。
- `unavailable` 和 `unknown` 不作为可选模式提供。

- 处于 `unavailable` 或 `unknown` 状态的 Water heaters 会被跳过。使用 **Any** 时，只要其他目标 water heaters 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 water heaters 都匹配，条件才通过。如果所有目标 water heaters 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 若要在模式变化时做出反应而不是检查当前模式，请使用 [热水器运行模式已更改](/home-assistant/triggers/water_heater.operation_mode_changed/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅在 Performance 模式下运行循环

当厨房运动传感器检测到活动时，仅当杂物间热水器已处于 **Performance** 模式时才运行热水循环泵。

- **触发器**：状态已更改：厨房运动变为 on
- **条件**：热水器运行模式
  - **目标**：杂物间热水器
  - **运行模式**：Performance
- **动作**：打开开关

<details>
<summary>performance 模式下的内循环的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Run recirculation only in performance mode"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_motion
      to: "on"
  conditions:
    - condition: water_heater.is_operation_mode
      target:
        entity_id: water_heater.utility_room
      options:
        operation_mode: performance
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.hot_water_recirculation
```

</details>

</details>

### 自动化：当所有目标热水器保持 Eco 模式时发送提醒

每天晚上，检查所有目标热水器是否已保持 **Eco** 模式 5 分钟。如果是，则发送确认消息。

- **触发器**：时间：21:00:00
- **条件**：热水器运行模式
  - **目标**：带有 energy 标签的热水器
  - **运行模式**：Eco
  - **Condition passes if**：All
  - **For at least**：00:05:00
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

<details>
<summary>Eco 模式检查的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Confirm Eco mode each evening"
  triggers:
    - trigger: time
      at: "21:00:00"
  conditions:
    - condition: water_heater.is_operation_mode
      target:
        label_id: energy_water_heaters
      options:
        operation_mode: eco
        behavior: all
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "All targeted water heaters have stayed in Eco mode for 5 minutes."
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



- [热水器已开启](/home-assistant/conditions/water_heater.is_on/)：测试一个或多个热水器是否已开启。




- [热水器已关闭](/home-assistant/conditions/water_heater.is_off/)：测试一个或多个热水器是否处于关闭状态。




- [热水器目标温度](/home-assistant/conditions/water_heater.is_target_temperature/)：测试一个或多个热水器的温度设定值。
