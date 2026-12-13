---
title: 温度变化
trigger: temperature.changed
domain: temperature
description: 当一个或多个温度读数发生变化时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - temperature.crossed_threshold
search: false
---

# 温度变化

**温度变化**触发器在温度读数发生变化后触发。温度会随着供暖或制冷系统的启停而逐渐变化，在午后阳光照射房间时升高，或在夜间下降。使用阈值类型来筛选哪些变化对你的自动化有意义。

使用**温度变化**来记录温度趋势，在房间温度发生明显变化时触发供暖或制冷，或在传感器读数出现可能预示问题的变化时向你发出提醒。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 Temperature changed：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 temperature sensor 所在的区域（例如您的 bedroom or living room）。您也可以选择设备、特定实体或标签。当您以多个实体为目标（通过区域、标签或多个实体选择）时，只要其中任何一个发生变化，触发器就会触发。
5. 在该目标显示的触发器中，选择 Temperature changed。
6. 在 **阈值类型** 下，配置何种变化会触发触发器：
   - 选择 **任意变化**，无论方向或新值如何，任何变化都会触发。
   - 选择 **高于** 或 **低于** 并输入一个数值，仅当新读数高于或低于该数值时触发。
   - 选择 **在范围内** 并输入下限和上限，仅当新读数落在该范围内时触发。
   - 选择 **在范围外** 并输入下限和上限，仅当新读数超出该范围时触发。
   - 对于每个选项，您可以输入 a fixed temperature，或选择一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果您没有数字辅助元素，可以通过选择 **创建新的数字辅助元素** 来创建一个。

7. 在 **单位** 下，选择用于阈值比较的 temperature unit(°C or °F)。

8. 选择 **保存**。

### 界面中的选项

- **`阈值类型`**：控制哪些变化会触发该触发器：

  - **任何变化**：发生任何变化时都会触发，无论方向或新值如何。
  - **高于**或**低于**（不含边界）：仅当新读数严格高于或低于阈值时触发。等于阈值的读数不会触发该触发器。
  - **在范围内**（含边界）：当新读数介于两个边界之间时触发。等于任一边界的读数会触发该触发器。
  - **在范围外**（不含边界）：当新读数低于下边界或高于上边界时触发。等于任一边界的读数不会触发该触发器。

  对于每种模式，您都可以输入 a fixed temperature，或引用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
- **`单位`**：用于阈值比较的 temperature unit。接受 `°C` or `°F`。使用数值阈值时必填（使用实体引用时无需填写）。 默认值为 `°C`。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**温度变化**表示为 `temperature.changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: temperature.changed
  target:
    entity_id: sensor.living_room_temperature
  options:
    threshold:
      type: above
      value:
        number: 20
        unit_of_measurement: "°C"
```

</details>

只要客厅温度传感器的读数变为高于 20°C 的值，就会触发。若要在任何变化时触发（无论方向或数值如何），请使用 `type: any` 并省略 `value`。

若只在新读数处于舒适范围内时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: temperature.changed
  target:
    entity_id: sensor.living_room_temperature
  options:
    threshold:
      type: between
      value_min:
        number: 20
        unit_of_measurement: "°C"
      value_max:
        number: 22
        unit_of_measurement: "°C"
```

</details>

若只在新读数超出舒适范围时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: temperature.changed
  target:
    entity_id: sensor.living_room_temperature
  options:
    threshold:
      type: outside
      value_min:
        number: 20
        unit_of_measurement: "°C"
      value_max:
        number: 22
        unit_of_measurement: "°C"
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：一个映射，定义哪种变化会触发触发器：

  - `type: any`：任何变化都会触发（无需其他键）。
  - `type: above`（不含边界）：设置最小值。当读数严格大于 `value` 时触发。等于 `value` 的读数不会触发。为 `value` 提供一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置最大值。当读数严格小于 `value` 时触发。等于 `value` 的读数不会触发。为 `value` 提供一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。当读数介于 `value_min` 和 `value_max` 之间时触发。等于任一边界的读数都会触发。提供 `value_min` 和 `value_max`，每个都带有一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围之外。当读数低于 `value_min` 或高于 `value_max` 时触发。等于任一边界的读数不会触发。提供 `value_min` 和 `value_max`，每个都带有一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。

  使用 `number` 键时，还必须包含 `unit_of_measurement` 以指定 temperature unit(`°C` or `°F`)。使用 `entity` 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位无法被 Home Assistant 转换，则触发器不会响应。

  例如:

  ```yaml
  threshold:
    type: outside
    value_min:
      entity: "input_number.comfort_temperature_min"
    value_max:
      number: "24"
      unit_of_measurement: "°C"
  ```

  `sensor` 或 `number` 实体的当前值会被用作阈值，从而可以动态比较两个读数。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 temperature sensor, thermostat, water heater, or weather entity。

- **实体**：一个特定的 temperature sensor, thermostat, water heater, or weather entity，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 temperature sensor, thermostat, water heater, or weather entity。
- **区域**：某个房间或区域中的所有 temperature sensor, thermostat, water heater, or weather entity。
- **楼层**：某个楼层上的所有 temperature sensor, thermostat, water heater, or weather entity。
- **标签**：共享某个标签的所有 temperature sensor, thermostat, water heater, or weather entity。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 temperature sensor, thermostat, water heater, or weather entity。

### 触发器变量

当触发器响应时，`trigger` 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。

以下触发器专用变量可用：

- `trigger.entity_id`：使触发器响应的实体的实体 ID。
- `trigger.from_state`：该实体的上一个状态对象。
- `trigger.to_state`：该实体的新状态对象。
- `trigger.for`：表示触发条件被满足时长的 Timedelta 对象（如适用）。

例如，在动作中使用 `{{ trigger.to_state.name }}`，以便在通知中包含使触发器响应的实体的名称。

`trigger` 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。

## 良好实践

- 使用提供当前温度的目标。气候（climate）、热水器（water heater）和天气（weather）实体必须公开当前温度属性。没有有效温度值的实体会被自动排除。
- 你也可以使用温度设备类（device class）的传感器。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，触发器就会对每次变化做出反应，无论数值是上升还是下降。例如，使用**高于** 20°C 时，从 25°C 变为 22°C 也会使触发器做出反应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任何变化**可在每次变化时触发，无论方向或新值落在何处。
- 若只在温度首次越过特定水平时做出反应，请改用[温度越过阈值](/home-assistant/triggers/temperature.crossed_threshold/)。
- 所有温度值都会自动转换为你指定的单位。例如，如果你的传感器以华氏度报告，但你以摄氏度配置触发器，转换会自动进行。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当温度离开舒适范围时开启供暖或制冷

当客厅温度变化到舒适范围（20 至 22°C）之外的值时，此自动化会开启供暖或制冷以恢复舒适的环境。

- **触发器**：温度变化
  - **目标**：客厅温度传感器
  - **阈值类型**：在范围外（20-22°C）
- **动作**：设置恒温器的 HVAC 模式（状态：cool）

<details>
<summary>超出舒适范围时进行温控的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Adjust climate when living room is uncomfortable"
  triggers:
    - trigger: temperature.changed
      target:
        entity_id: sensor.living_room_temperature
      options:
        threshold:
          type: outside
          value_min:
            number: 20
            unit_of_measurement: "°C"
          value_max:
            number: 22
            unit_of_measurement: "°C"
  actions:
    - if:
        - condition: template
          value_template: "{{ trigger.to_state.state | float < 20 }}"
      then:
        - action: climate.set_hvac_mode
          target:
            entity_id: climate.living_room
          data:
            hvac_mode: heat
      else:
        - action: climate.set_hvac_mode
          target:
            entity_id: climate.living_room
          data:
            hvac_mode: cool
```

</details>

</details>

### 自动化：当温度离开舒适范围时发出提醒

当任何房间的温度偏离 20 至 22°C 的舒适范围时，此自动化会发送通知，帮助你在家中保持一致的环境条件。

- **触发器**：温度变化
  - **目标**：所有温度传感器（标签）
  - **阈值类型**：在范围外（20-22°C）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>舒适范围告警的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert when temperature leaves comfort range"
  triggers:
    - trigger: temperature.changed
      target:
        label_id: temperature_sensors
      options:
        threshold:
          type: outside
          value_min:
            number: 20
            unit_of_measurement: "°C"
          value_max:
            number: 22
            unit_of_measurement: "°C"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Temperature in {{ trigger.to_state.name }} is {{ trigger.to_state.state }}°C.
          Comfortable range is 20-22°C.
```

</details>

</details>

### 自动化：当温度进入舒适范围时发出提醒

每当卧室温度变化到你个人舒适范围内的水平时，发送通知。使用数字辅助元素（number helper）作为范围边界，这样你就可以通过界面轻松调整你偏好的温度。

- **触发器**：温度变化
  - **目标**：卧室温度传感器
  - **阈值类型**：在范围内（实体：舒适温度最小值和最大值）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>使用数值辅助实体作为阈值的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert when temperature enters comfort range"
  triggers:
    - trigger: temperature.changed
      target:
        entity_id: sensor.bedroom_temperature
      options:
        threshold:
          type: between
          value_min:
            entity: input_number.comfort_temperature_min
          value_max:
            entity: input_number.comfort_temperature_max
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Bedroom temperature is now {{ trigger.to_state.state }}°C, within your comfort range."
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



- [温度越过阈值](/home-assistant/triggers/temperature.crossed_threshold/)：当一个或多个温度读数越过阈值时触发。
