---
title: 热水器目标温度已更改
trigger: water_heater.target_temperature_changed
domain: water_heater
description: 当一个或多个热水器的温度设定点发生更改时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - water_heater.target_temperature_crossed_threshold
  - water_heater.operation_mode_changed
search: false
---

# 热水器目标温度已更改

当热水器（water heater）实体 的目标温度设置发生更改时，**热水器目标温度已更改**触发器会被触发。目标温度是您希望热水器维持的设定点，而不是当前测量的水温。当您想对任何有意义的设定点更改做出反应时，可以使用此触发器，例如在有人将目标温度调高到超出平常水平时发送警报。

使用阈值类型来决定哪些更改是重要的。您可以在任何更改时触发，也可以仅在新设定点高于或低于某个值时触发，或者仅在新设定点落在某个范围之内或之外时触发。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**热水器目标温度已更改**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 从该目标显示的触发器中，选择**热水器目标温度已更改**。
6. 在**阈值类型**下，选择应触发触发器的设定点更改类型：
   - 选择**任何更改**以在任何设定点更改时触发。
   - 选择**高于**或**低于**以仅在新设定点高于或低于某个值时触发。
   - 选择**在范围内**或**在范围外**以仅在新设定点落在某个范围之内或之外时触发。
   - 您可以使用固定数字，或选择温度传感器、温度数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
   - 如果您需要辅助元素，请先单独创建该 辅助元素，然后再在此处使用。
7. 在**单位**下，选择输入数字时用于比较的温度单位。
8. 选择**保存**。

### 用户界面中的选项

- **`Threshold type`**：控制哪些设定点更改会触发触发器：

  - **任何更改**：在任何设定点更改时触发。
  - **高于**或**低于**（不含边界）：仅在新设定点严格高于或低于阈值时触发。设定点等于阈值时不触发触发器。
  - **在范围内**（含边界）：在新设定点介于两个边界之间时触发。设定点等于任一边界时触发触发器。
  - **在范围外**（不含边界）：在新设定点低于下边界或高于上边界时触发。设定点等于任一边界时不触发触发器。

  您可以使用固定数字，或选择温度传感器、温度数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
- **`Unit`**：用于阈值比较的温度单位。接受 `°C` 或 `°F`。使用数字阈值时必填（使用实体引用时不需要）。默认为 `°C`。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**热水器目标温度已更改**被称为 `water_heater.target_temperature_changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: water_heater.target_temperature_changed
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

当 `water_heater.utility_room` 的目标温度更改为高于 55°C 的值时，此触发器会被触发。

要在设定点落在首选范围之外时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: water_heater.target_temperature_changed
  target:
    entity_id: water_heater.utility_room
  options:
    threshold:
      type: outside
      value_min:
        entity: input_number.water_heater_min_target
      value_max:
        entity: input_number.water_heater_max_target
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：定义哪些设定点更改会触发触发器的映射：

  - `type: any`：在任何目标温度更改时触发。
  - `type: above`（不含边界）：在新设定点严格高于 `value` 时触发。设定点等于 `value` 时不触发触发器。
  - `type: below`（不含边界）：在新设定点严格低于 `value` 时触发。设定点等于 `value` 时不触发触发器。
  - `type: between`（含边界）：在新设定点介于 `value_min` 和 `value_max` 之间时触发。设定点等于任一边界时触发触发器。
  - `type: outside`（不含边界）：在新设定点低于 `value_min` 或高于 `value_max` 时触发。设定点等于任一边界时不触发触发器。

  对于 `type: above` 和 `type: below`，请使用 `value`，并搭配 `number` 和 `unit_of_measurement`，或 `entity`。对于 `type: between` 和 `type: outside`，请使用 `value_min` 和 `value_max`，每个都搭配 `number` 和 `unit_of_measurement`，或 `entity`。

  `entity` 值可以引用输入数字、传感器或数字实体。使用辅助元素时，请先单独创建该 辅助元素，然后再在此处使用。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 water_heater 实体。

- **实体**：一个特定的 water_heater 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 water_heater 实体。
- **区域**：某个房间或区域中的所有 water_heater 实体。
- **楼层**：某个楼层上的所有 water_heater 实体。
- **标签**：共享某个标签的所有 water_heater 实体。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 water_heater 实体。

### 触发器变量

当触发器响应时，`trigger` 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。

以下触发器专用变量可用：

- `trigger.entity_id`：使触发器响应的实体的实体 ID。
- `trigger.from_state`：该实体的上一个状态对象。
- `trigger.to_state`：该实体的新状态对象。
- `trigger.for`：表示触发条件被满足时长的 Timedelta 对象（如适用）。

例如，在动作中使用 `{{ trigger.to_state.name }}`，以便在通知中包含使触发器响应的实体的名称。

`trigger` 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。

## 了解更多

- 目标热水器实体必须公开目标温度属性。
- 此触发器监控的是目标温度设定点，而不是当前测量的水温。
- 若要仅在设定点越过阈值边界时做出反应，请使用[热水器目标温度越过阈值](/home-assistant/triggers/water_heater.target_temperature_crossed_threshold/)。
- 阈值实体必须提供温度值。支持的阈值来源包括温度传感器、温度数字实体和输入数字辅助元素。
- 当您使用实体作为阈值时，Home Assistant 会在设定点更改时使用该实体的当前值。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当目标温度被调高到超出安全日常设置时通知

当有人将热水器目标温度调高到超出您平常的日常设置时，发送通知，以便您可以再次确认该更改。

- **触发器**：热水器目标温度已更改
  - **目标**：设备间热水器
  - **阈值类型**：高于（55°C）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>高设定值通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the water heater target temperature is raised"
  triggers:
    - trigger: water_heater.target_temperature_changed
      target:
        entity_id: water_heater.utility_room
      options:
        threshold:
          type: above
          value:
            number: 55
            unit_of_measurement: "°C"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The water heater target temperature is now above 55°C."
```

</details>

</details>

### 自动化：当设定点回到正常范围时切换到节能模式

当目标温度被改回您的正常范围时，将热水器切换回节能模式。

- **触发器**：热水器目标温度已更改
  - **目标**：设备间热水器
  - **阈值类型**：在范围内（50-52°C）
- **动作**：设置热水器运行模式

<details>
<summary>恢复节能模式的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Return water heater to Eco mode"
  triggers:
    - trigger: water_heater.target_temperature_changed
      target:
        entity_id: water_heater.utility_room
      options:
        threshold:
          type: between
          value_min:
            number: 50
            unit_of_measurement: "°C"
          value_max:
            number: 52
            unit_of_measurement: "°C"
  actions:
    - action: water_heater.set_operation_mode
      target:
        entity_id: water_heater.utility_room
      data:
        operation_mode: eco
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::







## 相关触发器

探索相关触发器：



- [热水器目标温度越过阈值](/home-assistant/triggers/water_heater.target_temperature_crossed_threshold/)：当一个或多个热水器的温度设定值越过阈值时触发。




- [热水器运行模式改变](/home-assistant/triggers/water_heater.operation_mode_changed/)：当一个或多个热水器的运行模式改变为特定模式时触发。
