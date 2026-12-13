---
title: 温度越过阈值
trigger: temperature.crossed_threshold
domain: temperature
description: 当一个或多个温度读数越过阈值时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - temperature.changed
search: false
---

# 温度越过阈值

**温度越过阈值**（Temperature crossed threshold）触发器会在温度读数越过您定义的区域时触发。卧室传感器在寒冷夜晚降到 18°C 以下、客厅传感器在夏季升到 24°C 以上、读数进入目标舒适范围、或读数脱离该范围，这些情况都受支持。

使用**温度越过阈值**可以在温度变得不舒适时自动进行供暖或制冷、在房间状况偏离范围时提醒您，或协调响应特定温度级别的设备。

当您以多个实体（entity）为目标时，触发器的**触发时机**（Trigger when）选项控制其何时触发。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 Temperature crossed threshold：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择你想要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择你的 temperature sensor 所在的区域（例如你的 bedroom or living room）。你也可以选择设备、特定实体或标签。
5. 在该目标显示的触发器中，选择 Temperature crossed threshold。
6. 在 **阈值类型** 下，配置读数必须进入才能让触发器触发的区间：
   - 选择 **高于** 或 **低于** 并输入一个值，当读数越过该数值时触发。
   - 选择 **在范围内** 并输入下限和上限，当读数从外部进入该范围时触发。
   - 选择 **在范围外** 并输入下限和上限，当读数离开该范围（越过任一边界）时触发。
   - 对于每个选项，你可以输入 a fixed temperature，也可以选择一个传感器实体或[数值辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果你还没有数值辅助元素，可以选择 **创建新的数值辅助元素** 来创建一个。

7. 在 **单位** 下，选择用于阈值比较的 temperature unit(°C or °F)。

8. 在 **触发时机** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**，以控制目标为多个实体时触发器的行为。
9. 在 **至少持续** 下，设置读数必须超过阈值并保持多长时间，触发器才会触发。保持为零则立即触发。
10. 选择 **保存**。

### 界面中的选项

- **`阈值类型`**：控制哪些越阈情况会触发触发器：

  - **高于**（不含边界）：当读数越过并严格高于阈值时触发。读数等于阈值不会触发越阈。
  - **低于**（不含边界）：当读数越过并严格低于阈值时触发。读数等于阈值不会触发越阈。
  - **在范围内**（含边界）：当读数越过进入范围时触发。读数等于任一边界都被视为在范围内。
  - **在范围外**（不含边界）：当读数越过离开范围时触发。读数等于任一边界仍被视为在范围内。

  对于每种模式，你可以输入 a fixed temperature，或引用一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
- **`单位`**：用于阈值比较的 temperature unit。接受 `°C` or `°F`。使用数值阈值时必填（使用实体引用时无需填写）。 默认值为 `°C`。
- **`触发时机`**（可选）：当目标为多个实体时，控制触发器何时触发：

  - **每个**：任何目标实体越过阈值时都会触发。
  - **首个**：仅在首次越阈时触发。
  - **全部**：仅在所有目标实体都越过阈值后触发。

  这对应于 YAML 中的 `behavior` 字段。默认值为**每个**。
- **`持续至少`**：读数在越过阈值后必须保持多久，触发器才会触发。有助于避免因短暂波动而触发。例如，将其设置为 `0:05:00`，则仅在读数越过阈值并保持 5 分钟后才触发。默认值为 `0`（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**温度越过阈值**表示为 `temperature.crossed_threshold`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: temperature.crossed_threshold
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

只要客厅温度传感器进入舒适范围（20 到 22°C），就会触发。

若要在读数离开舒适范围时触发（升到 22°C 以上或降到 20°C 以下）：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: temperature.crossed_threshold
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

- **`threshold`**（`map`，必需）：定义触发触发器所需跨越阈值的映射：

  - `type: above`（不含边界）：设置最小值。当读数跨越到严格高于 `value` 时触发。等于 `value` 的读数不会触发跨越。为 `value` 提供一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置最大值。当读数跨越到严格低于 `value` 时触发。等于 `value` 的读数不会触发跨越。为 `value` 提供一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。当读数跨越进入该范围时触发。等于任一边界的读数都在范围内。提供 `value_min` 和 `value_max`，各自带一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围之外。当读数跨越离开该范围时触发。等于任一边界的读数仍被视为在范围内。提供 `value_min` 和 `value_max`，各自带一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。

  使用 `number` 键时，还必须包含 `unit_of_measurement` 来指定 temperature unit(`°C` or `°F`)。使用 `entity` 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位无法被 Home Assistant 转换，则触发器不会响应。

  例如:

  ```yaml
  threshold:
    type: between
    value_min:
      number: "18"
      unit_of_measurement: "°C"
    value_max:
      entity: "input_number.max_comfort_temperature"
  ```

  `sensor` 或 `number` 实体的当前值会被用作阈值，从而可以动态比较两个读数。
- **`behavior`**（`string`，可选，默认 `each`）：当目标为多个实体时，控制触发器何时触发：

  - `each`（默认）：每当任一目标实体跨越阈值时触发。
  - `first`：仅在第一次跨越阈值时触发。
  - `all`：仅在所有目标实体都跨越阈值后触发。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：读数必须超过阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示仅在读数超过阈值持续 5 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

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

### 多个目标时的行为

当你的目标包含多个实体（或选择了包含多个实体的区域、楼层或标签）时，**触发时机**选项控制触发器如何响应：

- **每个**（默认）：只要任意一个目标实体发生状态变化，触发器就会触发。例如，如果你监控客厅里的三个移动传感器，当有人经过传感器 1 时，自动化就会触发。片刻之后，当他们经过传感器 2 时，它会再次触发。每一个单独的事件都会被计入。
- **首个**：触发器只在目标组中的第一次状态变化时触发，然后会一直等待，直到所有目标实体都不再处于该状态后才会再次触发。例如，如果你监控同样的三个移动传感器，当第一个传感器检测到移动（有人进入了房间）时，自动化就会触发。之后另外两个传感器的触发会被忽略，因此每次"有人走进来"事件你只会收到一条通知，而不是三条。
- **全部**：触发器只在组中最后一个目标实体触发之后才会触发，也就是说，此时所有实体都已处于预期状态。例如，如果你监控客厅、卧室和走廊的灯，只有当这三个灯全部关闭时，自动化才会触发。这对于"只有当楼层上的所有灯都关闭后才启动扫地机器人"之类的场景非常有用，这样你就能确定房间里确实没有人了。

## 良好实践

- 使用能提供当前温度的目标。气候（Climate）、热水器（water heater）和天气（weather）实体必须公开当前温度属性。没有有效温度值的实体会被自动排除。
- 您也可以使用温度设备类（device class）的传感器。
- **高于**（Above）和**低于**（Below）仅在越过的那一刻触发。一旦读数高于阈值，触发器不会再次触发，直到读数回落到阈值以下并再次向上越过。
- **在范围内**（In range，`between`）在读数从范围外移动到范围内时触发。**在范围外**（Outside range，`outside`）在读数从范围内越过任一边界时触发。
- 室内舒适温度范围通常为 20 到 22°C（68 到 72°F）。使用这些边界的**在范围外**，可在状况偏离舒适区域的那一刻触发。
- 如果您还想对两次越过之间的较小波动做出反应，可将此触发器与[温度变化](/home-assistant/triggers/temperature.changed/)配合使用。
- 所有温度值都会自动转换为您指定的单位。例如，如果您的传感器以华氏度报告，而您以摄氏度配置触发器，转换会自动进行。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：温度进入舒适范围时关闭气候系统

此自动化在温度进入舒适范围（20 到 22°C）的那一刻关闭客厅气候系统，在达到舒适条件后节省能源。

- **触发器**：温度越过阈值
  - **目标**：客厅温度传感器
  - **阈值类型**：在范围内（20-22°C）
- **动作**：将恒温器 HVAC 模式设置为（状态：off）

<details>
<summary>舒适时关闭空调的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off climate when living room is comfortable"
  triggers:
    - trigger: temperature.crossed_threshold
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
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.living_room
      data:
        hvac_mode: "off"
```

</details>

</details>

### 自动化：卧室温度进入舒适范围时提醒

在开窗为闷热的卧室降温后，此自动化会在温度进入您偏好的舒适范围的那一刻提醒您，以便您关闭窗户。

- **触发器**：温度越过阈值
  - **目标**：卧室温度传感器
  - **阈值类型**：在范围内（20-22°C）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>进入舒适范围告警的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert when bedroom temperature is comfortable"
  triggers:
    - trigger: temperature.crossed_threshold
      target:
        entity_id: sensor.bedroom_temperature
      options:
        threshold:
          type: between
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
        title: "Temperature Alert"
        message: >-
          Bedroom temperature reached {{ trigger.to_state.state }}°C.
          You can now close the windows.
```

</details>

</details>

### 自动化：使用延迟防止误触发

为避免开关门窗时短暂温度波动导致的误触发，请添加**至少持续**（For at least）延迟。此自动化仅在温度低于 18°C 持续 5 分钟后才会触发。

- **触发器**：温度越过阈值
  - **目标**：客厅温度传感器
  - **阈值类型**：低于（18°C）
  - **至少持续**：5 分钟
- **动作**：将恒温器 HVAC 模式设置为（状态：heat）

<details>
<summary>使用延时避免误触发的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on heating when consistently cold"
  triggers:
    - trigger: temperature.crossed_threshold
      target:
        entity_id: sensor.living_room_temperature
      options:
        threshold:
          type: below
          value:
            number: 18
            unit_of_measurement: "°C"
        for: "00:05:00"
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.living_room
      data:
        hvac_mode: heat
```

</details>

</details>

### 自动化：基于可调节的舒适温度触发供暖

当温度低于您的个人舒适阈值时触发供暖。使用数字辅助元素（helper）作为阈值，这样您可以通过界面轻松调整它，而无需编辑自动化。

- **触发器**：温度越过阈值
  - **目标**：客厅温度传感器
  - **阈值类型**：低于（实体：舒适温度阈值）
- **动作**：将恒温器 HVAC 模式设置为（状态：heat）

<details>
<summary>使用数值辅助实体作为阈值的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on heating when crossing below comfort threshold"
  triggers:
    - trigger: temperature.crossed_threshold
      target:
        entity_id: sensor.living_room_temperature
      options:
        threshold:
          type: below
          value:
            entity: input_number.comfort_temperature_threshold
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.living_room
      data:
        hvac_mode: heat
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



- [温度变化](/home-assistant/triggers/temperature.changed/)：当一个或多个温度读数发生变化时触发。
