---
title: 电池电量越过阈值
trigger: battery.level_crossed_threshold
domain: battery
description: 在一个或多个电池电量读数越过阈值后触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - battery.level_changed
search: false
---

# 电池电量越过阈值

**电池电量越过阈值**（Battery level crossed threshold）触发器在电池电量越过您定义的区域时触发。烟雾探测器在使用数周后电量跌破 15%、扫地机器人返回充电座后电量升到 80% 以上、读数进入健康的电量范围，或读数脱离安全区域，这些情况都支持。

使用**电池电量越过阈值**可以在关键设备电量不足时自动发出警报、在设备充电完成时进行确认，或在电池供电的传感器电量足以可靠工作之前暂停自动化。

当您以多个实体为目标时，触发器的**触发时机**（Trigger when）选项控制其何时触发。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**电池电量越过阈值**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**（When）部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**（By target）下（参见[目标](#targets)），选择您的电池供电设备所在的区域（例如客厅或花园）。您也可以选择设备、特定实体或标签。
5. 在该目标显示的触发器中，选择**电池电量越过阈值**。
6. 在**阈值类型**（Threshold type）下，配置读数必须进入才能触发触发器的区域：
   - 选择**高于**（Above）或**低于**（Below）并输入一个值，在读数越过该水平时触发。
   - 选择**在范围内**（In range）并输入下限和上限，在读数从外部进入该范围时触发。
   - 选择**在范围外**（Outside range）并输入下限和上限，在读数离开该范围（越过任一边界）时触发。
   - 对于每个选项，您可以输入固定百分比（0–100%）、选择一个传感器实体，或选择一个[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。如果您还没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 在**触发时机**（Trigger when）下（参见[行为](#behavior-with-multiple-targets)），选择**每个**（Each）、**第一个**（First）或**全部**（All），以控制以多个实体为目标时触发器的行为。
8. 在**至少持续**（For at least）下，设置读数必须超过阈值多长时间后触发器才触发。保持为零则立即触发。
9. 选择**保存**。

### 用户界面中的选项

- **`Threshold type`**：控制读数必须进入才能触发触发器的区域：

  - **高于**（Above）或**低于**（Below）：输入一个值，在读数越过该水平时触发。
  - **在范围内**（In range）：输入下限和上限，在读数从外部进入该范围时触发。
  - **在范围外**（Outside range）：输入下限和上限，在读数离开该范围（越过任一边界）时触发。

  对于每种模式，您可以输入固定百分比（0–100%）、引用一个传感器实体，或一个[数字辅助元素](/home-assistant/integrations/input_number/)实体。
- **`Trigger when`**（可选，默认 `Each`）：当以多个实体为目标时，控制触发器何时触发：

  - **每个**（Each）：任何目标实体每次越过阈值时都触发。
  - **第一个**（First）：仅在第一次越过时触发。
  - **全部**（All）：仅在所有目标实体都越过阈值后触发。

  这对应于 YAML 中的 `behavior` 字段。默认为**每个**（Each）。
- **`For at least`**：读数必须超过阈值多长时间后触发器才触发。有助于避免因短暂波动而触发。例如，设置为 `0:30:00` 表示仅在读数超过阈值持续 30 分钟后才触发。默认为 `0`（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**电池电量越过阈值**写作 `battery.level_crossed_threshold`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: battery.level_crossed_threshold
  target:
    entity_id: sensor.hallway_motion_sensor_battery
  options:
    threshold:
      type: below
      value:
        number: 15
```

</details>

只要走廊运动传感器电池跌破 15%，就会触发。

要在设备充电回到安全范围时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: battery.level_crossed_threshold
  target:
    entity_id:
      - sensor.hallway_motion_sensor_battery
      - sensor.bedroom_smoke_detector_battery
  options:
    threshold:
      type: between
      value_min:
        number: 20
      value_max:
        number: 100
    behavior: all
```

</details>

当两个传感器都充电回到 20% 到 100% 的范围后触发一次。该范围包含两个边界。

要使用数字辅助元素作为可动态调整的阈值而无需编辑自动化：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: battery.level_crossed_threshold
  target:
    label_id: critical_sensors
  options:
    threshold:
      type: above
      value:
        entity: input_number.battery_replacement_threshold
    behavior: first
```

</details>

当第一个带有 `critical_sensors` 标签的传感器越过数字辅助元素的阈值时触发。

### YAML 中的选项

- **`threshold`**（`map`，必需）：一个映射，定义读数必须进入才能触发触发器的区域。将 `type` 设置为以下之一：

  - `above` 或 `below`：提供 `value`，其中包含 `number` 键或 `entity` 键。
  - `between` 或 `outside`：提供 `value_min` 和 `value_max`，每个都包含 `number` 键或 `entity` 键。

  例如：

  ```yaml
  threshold:
    type: below
    value:
      number: 20
  ```
- **`behavior`**（`string`，可选，默认 `each`）：当以多个实体为目标时，控制触发器何时触发。接受：

  - `each`：任何目标实体每次越过阈值时都触发。
  - `first`：仅在第一次越过时触发。
  - `all`：仅在所有目标实体都越过阈值后触发。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：读数必须超过阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:30:00` 表示仅在读数超过阈值持续 30 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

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

### 多个目标时的行为

当你的目标包含多个实体（或选择了包含多个实体的区域、楼层或标签）时，**触发时机**选项控制触发器如何响应：

- **每个**（默认）：只要任意一个目标实体发生状态变化，触发器就会触发。例如，如果你监控客厅里的三个移动传感器，当有人经过传感器 1 时，自动化就会触发。片刻之后，当他们经过传感器 2 时，它会再次触发。每一个单独的事件都会被计入。
- **首个**：触发器只在目标组中的第一次状态变化时触发，然后会一直等待，直到所有目标实体都不再处于该状态后才会再次触发。例如，如果你监控同样的三个移动传感器，当第一个传感器检测到移动（有人进入了房间）时，自动化就会触发。之后另外两个传感器的触发会被忽略，因此每次"有人走进来"事件你只会收到一条通知，而不是三条。
- **全部**：触发器只在组中最后一个目标实体触发之后才会触发，也就是说，此时所有实体都已处于预期状态。例如，如果你监控客厅、卧室和走廊的灯，只有当这三个灯全部关闭时，自动化才会触发。这对于"只有当楼层上的所有灯都关闭后才启动扫地机器人"之类的场景非常有用，这样你就能确定房间里确实没有人了。

## 良好实践

- 使用带有电池设备类别的传感器。
- 如果您使用实体作为阈值，其实体单位必须是 `%`。如果单位不同或没有单位，触发器不会响应。
- **高于**（Above）和**低于**（Below）仅在越过的那一刻触发。一旦读数高于阈值，触发器不会再次触发，直到读数回落到阈值以下并再次向上越过。
- **在范围内**（`between`）在读数从边界外移动到边界内时触发。**在范围外**（`outside`）在读数从边界内移动越过任一边界时触发。
- 如果您还想对两次越过之间的较小波动做出反应，可以将此触发器与[电池电量变化](/home-assistant/triggers/battery.level_changed/)触发器配合使用。
- 将此触发器与电池电量条件配合使用，以再次确认最终状态。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：烟雾探测器电池电量不足时发送紧急警报

烟雾探测器电池悄然失效是一种安全风险。此自动化会在家中任何烟雾探测器电量跌破 15% 的那一刻发送通知，让您在最关键的时刻到来之前有时间更换电池。

- **触发器**：电池电量越过阈值
  - **目标**：所有烟雾探测器实体（按标签）
  - **阈值类型**：低于 15%
  - **触发时机**：每个
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>烟雾探测器电池警报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert when smoke detector battery is critical"
  triggers:
    - trigger: battery.level_crossed_threshold
      target:
        label_id: smoke_detectors
      options:
        threshold:
          type: below
          value:
            number: 15
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "A smoke detector battery is below 15%. Replace it immediately."
```

</details>

</details>

### 自动化：扫地机器人充满电时进行确认

扫地机器人充电需要一段时间。此自动化会在扫地机器人电量保持在 95% 以上至少 10 分钟后发送通知，这样您就知道它真正准备好了，而不只是短暂达到峰值。

- **触发器**：电池电量越过阈值
  - **目标**：扫地机器人电池实体
  - **阈值类型**：高于 95%
  - **触发时机**：每个
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>扫地机器人充满电通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when robot vacuum is fully charged"
  triggers:
    - trigger: battery.level_crossed_threshold
      target:
        entity_id: sensor.robot_vacuum_battery
      options:
        threshold:
          type: above
          value:
            number: 95
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The robot vacuum is fully charged and ready to go."
```

</details>

</details>

### 自动化：越过可调阈值时发出警报

使用数字辅助元素，这样您就可以从用户界面更改警报阈值，而无需编辑自动化。

- **触发器**：电池电量越过阈值
  - **目标**：花园摄像头电池实体
  - **阈值类型**：低于（实体：低电量阈值辅助元素）
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>使用数字辅助元素作为阈值的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Garden camera low battery alert"
  triggers:
    - trigger: battery.level_crossed_threshold
      target:
        entity_id: sensor.garden_camera_battery
      options:
        threshold:
          type: below
          value:
            entity: input_number.low_battery_alert_threshold
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Garden camera battery is below the configured alert level."
```

</details>

</details>
