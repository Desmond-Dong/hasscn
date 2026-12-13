---
title: 热水器目标温度
condition: water_heater.is_target_temperature
domain: water_heater
description: 测试一个或多个热水器的温度设定值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - water_heater.is_on
  - water_heater.is_off
  - water_heater.is_operation_mode
search: false
---

# 热水器目标温度

当热水器（water heater）实体 的目标温度设置满足你定义的阈值时，**热水器目标温度**条件通过。目标温度是你希望热水器维持的设定值，而不是当前测得的水温。当你希望自动化仅在某设定值已高于、低于、处于或超出某个范围时运行，可以使用此条件。

当你针对多个热水器时，条件的**条件通过条件**选项控制检查结果的组合方式。你可以要求任意一个目标热水器满足阈值，也可以要求所有热水器都满足。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**热水器目标温度**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 从该目标显示的条件中，选择**热水器目标温度**。
6. 在**阈值类型**下，选择哪些设定值应通过该条件：
   - 选择**高于**或**低于**以将设定值与一个阈值进行比较。
   - 选择**在范围内**或**在范围外**以将设定值与下限和上限进行比较。
   - 你可以使用固定数字，或选择温度传感器、温度数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
7. 在**单位**下，选择输入数字时用于比较的温度单位。
8. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
9. 在**至少持续**下，输入设定值必须保持在阈值多长时间后条件才通过。
10. 选择**保存**。

### UI 中的选项

- **`Threshold type`**：目标温度设定值必须满足此阈值，条件才能通过。**高于**和**低于**是排他的：等于阈值的设定值不会通过。**在范围内**包含两个边界：等于任一边界的设定值都会通过。**在范围外**排除两个边界：等于任一边界的设定值不会通过。默认为**高于**。

  你可以使用固定数字，或选择温度传感器、温度数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
- **`Unit`**：用于阈值比较的温度单位。接受 `°C`、`°F` 或 `K`。使用数字阈值时必填（使用实体引用时不需要）。
- **`Condition passes if`**：当针对多个热水器时，控制结果的组合方式。选择**任意**表示只要至少一个目标热水器满足阈值即通过，或选择**全部**表示只有所有目标热水器都满足时才通过。默认为**任意**。
- **`For at least`**：设定值必须持续满足阈值多长时间后条件才通过。默认为 `0`（立即通过）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，**热水器目标温度**被称为 `water_heater.is_target_temperature`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: water_heater.is_target_temperature
  target:
    entity_id: water_heater.utility_room
  options:
    threshold:
      type: above
      value:
        number: 55
        unit_of_measurement: "°C"
```

</details>

当 `water_heater.utility_room` 的目标温度高于 55°C 时，此条件通过。

要检查设定值是否保持在首选范围内：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: water_heater.is_target_temperature
  target:
    entity_id: water_heater.utility_room
  options:
    threshold:
      type: between
      value_min:
        entity: input_number.water_heater_min_target
      value_max:
        entity: input_number.water_heater_max_target
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：目标温度设定值必须满足此阈值，条件才能通过：

  - `type: above`（排他）：设置一个最小值。设定值必须严格高于阈值才能通过。
  - `type: below`（排他）：设置一个最大值。设定值必须严格低于阈值才能通过。
  - `type: between`（包含）：定义一个范围。设定值必须介于两个边界之间或等于其中一个边界才能通过。
  - `type: outside`（排他）：定义一个范围外区间。设定值必须超出任一边界才能通过。

  对于 `type: above` 和 `type: below`，使用 `value`，并搭配 `number` 和 `unit_of_measurement`，或 `entity`。对于 `type: between` 和 `type: outside`，使用 `value_min` 和 `value_max`，每个都搭配 `number` 和 `unit_of_measurement`，或 `entity`。

  使用 `entity` 时，在条件求值的时刻，该实体的当前读数将用作阈值。Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位 Home Assistant 无法转换，则条件不通过。
- **`behavior`**（`string`，可选，默认 `any`）：当针对多个热水器时，控制结果的组合方式。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：设定值必须持续满足阈值多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:10:00` 表示等待 10 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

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

## 须知

- 目标热水器实体必须公开目标温度属性。
- 阈值实体必须提供温度值。支持的阈值来源包括温度传感器、温度数字实体和数字输入辅助元素。
- 此条件检查的是目标温度设定值，而不是当前测得的水温。

- 处于 `unavailable` 或 `unknown` 状态的 Water heaters 会被跳过。使用 **Any** 时，只要其他目标 water heaters 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 water heaters 都匹配，条件才通过。如果所有目标 water heaters 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 要检查当前测得的温度而不是设定值，请使用[温度值](/home-assistant/conditions/temperature.is_value/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅当目标温度已经较低时启用离家模式

当你离开家时，仅当热水器目标温度已经低于你正常的白天设置时，才启用离家模式。

- **触发器**：状态改变：Person 变为 not_home
- **条件**：热水器目标温度
  - **目标**：设备间热水器
  - **阈值类型**：低于（50°C）
- **动作**：设置热水器离家模式

<details>
<summary>从较低设定温度启用离家模式的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Enable away mode when the setpoint is already low"
  triggers:
    - trigger: state
      entity_id: person.alex
      to: "not_home"
  conditions:
    - condition: water_heater.is_target_temperature
      target:
        entity_id: water_heater.utility_room
      options:
        threshold:
          type: below
          value:
            number: 50
            unit_of_measurement: "°C"
  actions:
    - action: water_heater.set_away_mode
      target:
        entity_id: water_heater.utility_room
      data:
        away_mode: true
```

</details>

</details>

### 自动化：当目标温度持续超出首选范围时发送通知

每小时检查一次目标温度是否已持续超出首选范围 10 分钟。如果是，则发送通知。

- **触发器**：时间模式：每小时
- **条件**：热水器目标温度
  - **目标**：设备间热水器
  - **阈值类型**：在范围外（50-55°C）
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>目标温度提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Check whether the target temperature stays outside range"
  triggers:
    - trigger: time_pattern
      hours: "/1"
  conditions:
    - condition: water_heater.is_target_temperature
      target:
        entity_id: water_heater.utility_room
      options:
        threshold:
          type: outside
          value_min:
            number: 50
            unit_of_measurement: "°C"
          value_max:
            number: 55
            unit_of_measurement: "°C"
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The water heater target temperature has stayed outside 50-55°C for 10 minutes."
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




- [热水器运行模式](/home-assistant/conditions/water_heater.is_operation_mode/)：测试一个或多个热水器是否被设置为特定运行模式。
