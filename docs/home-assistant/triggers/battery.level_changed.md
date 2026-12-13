---
title: 电池电量变化
trigger: battery.level_changed
domain: battery
description: 当一个或多个电池的电量发生变化时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - battery.level_crossed_threshold
search: false
---

# 电池电量变化

**电池电量变化**触发器在电池电量读数发生变化后触发。电池电量会随着设备的使用逐渐耗尽，在插入电源时充电，或在传感器报告新读数时短暂跳变。使用阈值类型来筛选哪些变化对你的自动化有意义。

阈值类型控制新读数必须落在什么范围内触发器才会触发。你可以要求新值高于某个电量、低于某个电量、在某个范围内，或在某个范围之外。你也可以选择**任何变化**，在任何变化时都触发。

使用**电池电量变化**可以在设备电量开始不足时收到通知、记录电池随时间的耗电情况，或触发更换常用传感器电池的提醒。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**电池电量变化**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择你的电池供电设备所在的区域（例如走廊或花园）。你也可以选择设备、特定实体或标签。当你以多个实体为目标（通过区域、标签或多个实体选择）时，其中任何一个发生变化都会触发。
5. 从该目标显示的触发器中，选择**电池电量变化**。
6. 在**阈值类型**下，配置哪种变化会触发触发器：
   - 选择**任何变化**，无论方向或新值如何，任何变化都会触发。
   - 选择**高于**或**低于**并输入一个值，仅当新读数高于或低于该值时触发。
   - 选择**在范围内**并输入下限和上限，仅当新读数落在该范围内时触发。
   - 选择**在范围外**并输入下限和上限，仅当新读数在该范围之外时触发。
   - 对于每个选项，你可以输入固定的百分比（0–100%）、选择一个传感器实体，或一个[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果你还没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 选择**保存**。

### 界面中的选项

- **`Threshold type`**：控制哪些变化会触发触发器：

  - **任何变化**：任何变化都会触发，无论方向或新值如何。
  - **高于**或**低于**（不含边界）：仅当新读数严格高于或低于阈值时触发。读数等于阈值时不触发。
  - **在范围内**（含边界）：当新读数介于两个边界之间时触发。读数等于任一边界时也会触发。
  - **在范围外**（不含边界）：当新读数低于下限或高于上限时触发。读数等于任一边界时不触发。

  对于每种模式，你可以输入固定的百分比（0–100%）、引用一个传感器实体，或一个[数字辅助元素](/home-assistant/integrations/input_number/)实体。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**电池电量变化**表示为 `battery.level_changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: battery.level_changed
  target:
    entity_id: sensor.front_door_sensor_battery
  options:
    threshold:
      type: below
      value:
        number: 20
```

</details>

当前门传感器电池电量变化到低于 20% 的值时，触发器就会做出反应。

要仅在充电后新读数落在健康电量范围内时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: battery.level_changed
  target:
    entity_id:
      - sensor.front_door_sensor_battery
      - sensor.garden_camera_battery
  options:
    threshold:
      type: between
      value_min:
        number: 80
      value_max:
        number: 100
```

</details>

只要任一设备充电回到 80% 到 100% 的范围内，就会触发。该范围包含两个边界，因此读数为 80% 或 100% 时也会触发。

要使用数字辅助元素作为可动态调整的阈值而无需编辑自动化：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: battery.level_changed
  target:
    entity_id: sensor.front_door_sensor_battery
  options:
    threshold:
      type: below
      value:
        entity: input_number.low_battery_alert_threshold
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：一个映射，定义哪种变化会触发触发器：

  - `type: any`：任何变化都会触发（无需其他键）。
  - `type: above` 或 `type: below`（不含边界）：当读数严格高于或低于 `value` 时触发。读数等于 `value` 时不触发。`value` 需提供 `number` 键（字面百分比）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：当读数介于 `value_min` 和 `value_max` 之间时触发。读数等于任一边界时也会触发。
  - `type: outside`（不含边界）：当读数低于 `value_min` 或高于 `value_max` 时触发。读数等于任一边界时不触发。

  对于 `type: between` 和 `type: outside`，需提供 `value_min` 和 `value_max`，每个都带 `number` 键（字面百分比）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 battery level sensor。

- **实体**：一个特定的 battery level sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 battery level sensor。
- **区域**：某个房间或区域中的所有 battery level sensor。
- **楼层**：某个楼层上的所有 battery level sensor。
- **标签**：共享某个标签的所有 battery level sensor。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 battery level sensor。

### 触发器变量

当触发器响应时，`trigger` 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。

以下触发器专用变量可用：

- `trigger.entity_id`：使触发器响应的实体的实体 ID。
- `trigger.from_state`：该实体的上一个状态对象。
- `trigger.to_state`：该实体的新状态对象。
- `trigger.for`：表示触发条件被满足时长的 Timedelta 对象（如适用）。

例如，在动作中使用 `{{ trigger.to_state.name }}`，以便在通知中包含使触发器响应的实体的名称。

`trigger` 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。

## 须知

- 使用带有电池设备类别的传感器。
- 如果使用实体作为阈值，其实体单位必须是 `%`。如果单位不同或没有单位，触发器不会做出反应。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，无论数值是上升还是下降，触发器都会做出反应。例如，使用**高于** 50% 时，从 80% 变化到 70% 也会使触发器做出反应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任何变化**可在每次读数更新时触发，无论方向或新值落在何处。
- 要仅在电池电量首次越过特定值时做出反应，请改用[电池电量越过阈值](/home-assistant/triggers/battery.level_crossed_threshold/)。
- 将此触发器与电池电量条件配合使用，以在继续自动化之前验证读数是否满足阈值。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：门传感器电量不足时通知

门传感器通常安装在角落里，很少受到关注，直到它们停止响应。此自动化在前门传感器电池电量低于 25% 时发送通知，以便你可以在其失效前更换电池。

- **触发器**：电池电量变化
  - **目标**：前门传感器电池实体
  - **阈值类型**：低于 25%
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>低电量通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when front door sensor battery is low"
  triggers:
    - trigger: battery.level_changed
      target:
        entity_id: sensor.front_door_sensor_battery
      options:
        threshold:
          type: below
          value:
            number: 25
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Front door sensor battery is below 25%. Time to replace it."
```

</details>

</details>
