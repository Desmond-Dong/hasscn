---
title: 恒温器目标温度越过阈值
trigger: climate.target_temperature_crossed_threshold
domain: climate
description: 当一个或多个恒温器的温度设定值越过阈值时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - climate.target_temperature_changed
  - climate.target_humidity_crossed_threshold
search: false
---

# 恒温器目标温度越过阈值

**恒温器目标温度越过阈值**触发器在恒温器实体的目标温度（设定值）越过某个阈值时触发。与[恒温器目标温度变化](/home-assistant/triggers/climate.target_temperature_changed/)不同——后者在目标温度变化并落在某个特定值时触发——此触发器仅在设定值从阈值一侧越过到另一侧的那一刻触发。

当您想要在设定值进入或退出某个范围的确切时刻做出反应时，可以使用此触发器，例如当恒温器被调整到更激进或更保守的温度时。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**恒温器目标温度越过阈值**：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的恒温器所在的区域（例如卧室或客厅）。您也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**恒温器目标温度越过阈值**。
6. 在**阈值类型**下，配置哪种越界方式会触发触发器：
   - 选择**高于**并输入一个值，当设定值越过高于该值时触发。
   - 选择**低于**并输入一个值，当设定值越过低于该值时触发。
   - 选择**在范围内**并输入下限和上限，当设定值从范围外越过进入范围内时触发。
   - 选择**在范围外**并输入下限和上限，当设定值越过离开范围时触发。
   - 对于每个选项，您可以输入固定温度，或选择传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果您没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 在**单位**下，选择用于阈值比较的温度单位（°C 或 °F）。
8. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制当目标为多个恒温器时触发器的行为。
9. 在**至少持续**下，设置恒温器必须超出阈值多长时间后触发器才触发。保持为零则立即触发。
10. 选择**保存**。

### 用户界面中的选项

- **`Threshold type`**：控制哪种越界方式会触发触发器：

  - **高于**（不含边界）：当设定值越过到严格高于阈值时触发。设定值等于阈值时不视为越界。
  - **低于**（不含边界）：当设定值越过到严格低于阈值时触发。设定值等于阈值时不视为越界。
  - **在范围内**（含边界）：当设定值越过进入范围时触发。设定值等于任一边界时视为在范围内。
  - **在范围外**（不含边界）：当设定值越过离开范围时触发。设定值等于任一边界时仍视为在范围内。

  对于每种模式，您可以输入固定温度，或引用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
- **`Unit`**：用于阈值比较的温度单位。接受 `°C` 或 `°F`。使用数值阈值时必填（使用实体引用时不需要）。默认为 `°C`。
- **`Trigger when`**（可选）：当目标为多个恒温器时，控制触发器何时触发：

  - **每个**（默认）：任何目标恒温器越过阈值时都会触发。
  - **第一个**：仅在第一次越过阈值时触发。
  - **全部**：仅在所有目标恒温器都越过阈值后触发。
- **`For at least`**：恒温器设定值必须超出阈值多长时间后触发器才触发。有助于避免短暂调整导致的误触发。默认为 `0`（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**恒温器目标温度越过阈值**被称为 `climate.target_temperature_crossed_threshold`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: climate.target_temperature_crossed_threshold
  target:
    entity_id: climate.living_room
  options:
    threshold:
      type: above
      value:
        number: 24
        unit_of_measurement: "°C"
```

</details>

当 `climate.living_room` 的目标温度越过高于 24°C 时触发。

要在设定值越过进入节能范围时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: climate.target_temperature_crossed_threshold
  target:
    entity_id: climate.living_room
  options:
    threshold:
      type: between
      value_min:
        number: 18
        unit_of_measurement: "°C"
      value_max:
        number: 22
        unit_of_measurement: "°C"
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：定义触发器何时应触发的映射：

  - `type: above`（不含边界）：设置一个最小值。当设定值越过到严格高于 `value` 时触发。设定值等于 `value` 时不视为越界。`value` 需提供 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置一个最大值。当设定值越过到严格低于 `value` 时触发。设定值等于 `value` 时不视为越界。`value` 需提供 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。当设定值越过进入范围时触发。设定值等于任一边界时视为在范围内。需提供 `value_min` 和 `value_max`，每个都带 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围外条件。当设定值越过离开范围时触发。设定值等于任一边界时仍视为在范围内。需提供 `value_min` 和 `value_max`，每个都带 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。

  使用 `number` 键时，还必须包含 `unit_of_measurement` 以指定温度单位（`°C` 或 `°F`）。使用 `entity` 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位 Home Assistant 无法转换，则触发器不会响应。

  例如：

  ```yaml
  threshold:
    type: outside
    value_min:
      entity: input_number.comfortable_temperature_min
    value_max:
      number: 24
      unit_of_measurement: °C
  ```

  `sensor` 或 `number` 实体的当前值将用作阈值，这使您可以动态比较两个温度设定值。
- **`behavior`**（`string`，可选，默认 `each`）：当目标为多个恒温器时，控制触发器何时触发：

  - `each`（默认）：任何目标恒温器越过阈值时都会触发。
  - `first`：仅在第一次越过阈值时触发。
  - `all`：仅在所有目标恒温器都越过阈值后触发。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：恒温器设定值必须超出阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 表示仅在设定值超出阈值 10 秒后才触发，这有助于忽略意外或短暂的调整。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 climate 实体。

- **实体**：一个特定的 climate 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 climate 实体。
- **区域**：某个房间或区域中的所有 climate 实体。
- **楼层**：某个楼层上的所有 climate 实体。
- **标签**：共享某个标签的所有 climate 实体。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 climate 实体。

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

- 使用暴露目标温度属性的气候（climate）实体。
- 此触发器监控的是目标温度设定值（您希望恒温器维持的温度），而不是当前室温（实际测量的温度）。要对测量的室温变化做出反应，请改用[温度越过阈值](/home-assistant/triggers/temperature.crossed_threshold/)。
- 阈值类型控制越界的方向。**高于**和**低于**在沿一个方向越过单个值时触发，而**在范围内**和**在范围外**在越过范围的边界时触发。
- 触发器仅在越界的时刻触发，而不是在设定值持续超出阈值期间。
- 要对落在某个特定值的任何变化做出反应，请改用[恒温器目标温度变化](/home-assistant/triggers/climate.target_temperature_changed/)。
- 所有温度值都会自动转换为您指定的单位。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当所有设定值降低时激活节能模式

当客厅区域的所有恒温器设定值都越过低于 20°C 时，激活节能模式预设以节省能源。等待所有恒温器可确保整个区域都已设置为节能状态。

- **触发器**：恒温器目标温度越过阈值
  - **目标**：客厅区域
  - **阈值类型**：低于（20°C）
  - **触发条件**：全部
- **动作**：设置恒温器预设模式

<details>
<summary>启用节能模式的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Activate economy mode when all setpoints lowered"
  triggers:
    - trigger: climate.target_temperature_crossed_threshold
      target:
        area_id: living_room
      options:
        threshold:
          type: below
          value:
            number: 20
            unit_of_measurement: "°C"
        behavior: all
  actions:
    - action: climate.set_preset_mode
      target:
        area_id: living_room
      data:
        preset_mode: "eco"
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



- [恒温器目标温度已更改](/home-assistant/triggers/climate.target_temperature_changed/)：当一个或多个恒温器的温度设定点发生更改时触发。




- [恒温器目标湿度越过阈值](/home-assistant/triggers/climate.target_humidity_crossed_threshold/)：当一个或多个恒温器的湿度设定值越过阈值时触发。
