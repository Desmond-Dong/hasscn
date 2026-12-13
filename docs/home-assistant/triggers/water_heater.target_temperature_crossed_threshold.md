---
title: 热水器目标温度越过阈值
trigger: water_heater.target_temperature_crossed_threshold
domain: water_heater
description: 当一个或多个热水器的温度设定值越过阈值时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - water_heater.target_temperature_changed
  - water_heater.operation_mode_changed
search: false
---

# 热水器目标温度越过阈值

当热水器（water heater）实体的目标温度越过阈值时，**热水器目标温度越过阈值**触发器会被触发。与[热水器目标温度已更改](/home-assistant/triggers/water_heater.target_temperature_changed/)（它会对任何匹配的落点值作出反应）不同，此触发器仅在设定值越过阈值（进入、离开、高于或低于阈值）的那一刻作出反应。

当您想对"越过"这一动作本身作出反应时可以使用它，例如当目标温度升高超过某个点时打开循环泵。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**热水器目标温度越过阈值**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 从该目标显示的触发器中，选择**热水器目标温度越过阈值**。
6. 在**阈值类型**下，选择设定值必须以何种方式越过阈值。
7. 如有需要，选择一个固定数字或一个受支持的温度实体作为阈值。
8. 在**单位**下，选择输入数字时用于比较的温度单位。
9. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
10. 在**至少持续**下，输入热水器必须超出阈值多长时间后触发器才会触发。
11. 选择**保存**。

### UI 中的选项

- **`Threshold type`**：控制哪些阈值越机会触发触发器：

  - **高于**（不含）：当设定值越过并严格高于阈值时触发。设定值等于阈值时不视为越过。
  - **低于**（不含）：当设定值越过并严格低于阈值时触发。设定值等于阈值时不视为越过。
  - **在范围内**（含）：当设定值越过进入该范围时触发。设定值等于任一边界时视为在范围内。
  - **在范围外**（不含）：当设定值越过离开该范围时触发。设定值等于任一边界时仍视为在范围内。

  您可以使用固定数字，或选择一个温度传感器、温度数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
- **`Unit`**：用于阈值比较的温度单位。接受 `°C` 或 `°F`。使用数字阈值时必填（使用实体引用时不需要）。默认为 `°C`。
- **`Trigger when`**（可选）：当目标为多个热水器时，控制触发器何时触发：

  - **每个**（默认）：任何目标热水器每次越过阈值时都触发。
  - **第一个**：仅在第一次越过阈值时触发。
  - **全部**：仅在所有目标热水器都越过阈值后触发。
- **`For at least`**：设定值必须超出阈值多长时间后触发器才会触发。默认为 `0`（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**热水器目标温度越过阈值**被称为 `water_heater.target_temperature_crossed_threshold`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: water_heater.target_temperature_crossed_threshold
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

当 `water_heater.utility_room` 的目标温度越过并高于 55°C 时触发。

要等待跨多个热水器的持续变化：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: water_heater.target_temperature_crossed_threshold
  target:
    label_id: upstairs_water_heaters
  options:
    threshold:
      type: below
      value:
        number: 48
        unit_of_measurement: "°C"
    behavior: all
    for: "00:10:00"
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：定义触发器何时应触发的映射：

  - `type: above`：当设定值越过并严格高于 `value` 时触发。
  - `type: below`：当设定值越过并严格低于 `value` 时触发。
  - `type: between`（含）：当设定值越过进入 `value_min` 和 `value_max` 之间的范围时触发。设定值等于任一边界时视为在范围内。
  - `type: outside`（不含）：当设定值越过离开该范围，低于 `value_min` 或高于 `value_max` 时触发。设定值等于任一边界时仍视为在范围内。

  对于 `type: above` 和 `type: below`，使用 `value`，其值为 `number` 和 `unit_of_measurement`，或 `entity`。对于 `type: between` 和 `type: outside`，使用 `value_min` 和 `value_max`，每个的值为 `number` 和 `unit_of_measurement`，或 `entity`。
- **`behavior`**（`string`，可选，默认 `each`）：当目标为多个热水器时，控制触发器何时触发：

  - `each`（默认）：任何目标热水器每次越过阈值时都触发。
  - `first`：仅在第一次越过阈值时触发。
  - `all`：仅在所有目标热水器都越过阈值后触发。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：设定值必须超出阈值多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:10:00` 表示等待 10 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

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

### 多个目标时的行为

当你的目标包含多个实体（或选择了包含多个实体的区域、楼层或标签）时，**触发时机**选项控制触发器如何响应：

- **每个**（默认）：只要任意一个目标实体发生状态变化，触发器就会触发。例如，如果你监控客厅里的三个移动传感器，当有人经过传感器 1 时，自动化就会触发。片刻之后，当他们经过传感器 2 时，它会再次触发。每一个单独的事件都会被计入。
- **首个**：触发器只在目标组中的第一次状态变化时触发，然后会一直等待，直到所有目标实体都不再处于该状态后才会再次触发。例如，如果你监控同样的三个移动传感器，当第一个传感器检测到移动（有人进入了房间）时，自动化就会触发。之后另外两个传感器的触发会被忽略，因此每次"有人走进来"事件你只会收到一条通知，而不是三条。
- **全部**：触发器只在组中最后一个目标实体触发之后才会触发，也就是说，此时所有实体都已处于预期状态。例如，如果你监控客厅、卧室和走廊的灯，只有当这三个灯全部关闭时，自动化才会触发。这对于"只有当楼层上的所有灯都关闭后才启动扫地机器人"之类的场景非常有用，这样你就能确定房间里确实没有人了。

## 须知

- 目标热水器实体必须公开目标温度属性。
- 此触发器监控的是目标温度设定值，而不是当前测量的水温。
- 它仅在设定值越过阈值边界时触发。当设定值保持在阈值之外时，它不会持续触发。
- 要对落在范围之上、之下、之内或之外的任何设定值变化作出反应，请使用[热水器目标温度已更改](/home-assistant/triggers/water_heater.target_temperature_changed/)。
- 当您使用实体作为阈值时，Home Assistant 会在越过发生时使用该实体的当前值。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当设定值越过 55°C 以上时启动循环

当目标温度升高超过 55°C 时，启动循环泵，以便更快地获得热水。

- **触发器**：热水器目标温度越过阈值
  - **目标**：设备间热水器
  - **阈值类型**：高于（55°C）
- **动作**：打开开关

<details>
<summary>启动循环的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start recirculation after a higher setpoint"
  triggers:
    - trigger: water_heater.target_temperature_crossed_threshold
      target:
        entity_id: water_heater.utility_room
      options:
        threshold:
          type: above
          value:
            number: 55
            unit_of_measurement: "°C"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.hot_water_recirculation
```

</details>

</details>

### 自动化：当所有目标热水器保持在最低设定值以下时通知

当每个目标热水器的目标温度低于您的最低舒适设置达 10 分钟时，发送通知。

- **触发器**：热水器目标温度越过阈值
  - **目标**：楼上热水器
  - **阈值类型**：低于（48°C）
  - **触发条件**：全部
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>低设定值警告的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Warn when all water heaters are set too low"
  triggers:
    - trigger: water_heater.target_temperature_crossed_threshold
      target:
        label_id: upstairs_water_heaters
      options:
        threshold:
          type: below
          value:
            number: 48
            unit_of_measurement: "°C"
        behavior: all
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "All targeted water heaters have stayed below 48°C for 10 minutes."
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



- [热水器目标温度已更改](/home-assistant/triggers/water_heater.target_temperature_changed/)：当一个或多个热水器的温度设定点发生更改时触发。




- [热水器运行模式改变](/home-assistant/triggers/water_heater.operation_mode_changed/)：当一个或多个热水器的运行模式改变为特定模式时触发。
