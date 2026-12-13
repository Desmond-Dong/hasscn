---
title: 恒温器目标温度已更改
trigger: climate.target_temperature_changed
domain: climate
description: 当一个或多个恒温器的温度设定点发生更改时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - climate.target_temperature_crossed_threshold
  - climate.target_humidity_changed
search: false
---

# 恒温器目标温度已更改

**恒温器目标温度已更改**触发器在恒温器实体的目标温度（设定点）发生更改后触发。目标温度是您希望恒温器维持的温度，而不是当前室温。当您想对期望温度的调整做出反应时，请使用此触发器，无论这些调整是通过 UI、自动化、语音命令还是直接在设备上进行的。

使用阈值类型来筛选哪些更改对您的自动化有意义。您可以在任何更改时触发，也可以仅在新设定点高于、低于、处于或超出特定范围时触发。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**恒温器目标温度已更改**：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的恒温器所在的区域（例如卧室或客厅）。您也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**恒温器目标温度已更改**。
6. 在**阈值类型**下，配置哪种更改会触发触发器：
   - 选择**任何更改**以在任何更改时触发，无论方向或新值如何。
   - 选择**高于**或**低于**并输入一个值，仅在新设定点高于或低于该值时触发。
   - 选择**在范围内**并输入下限和上限，仅在新设定点落在该范围内时触发。
   - 选择**超出范围**并输入下限和上限，仅在新设定点超出该范围时触发。
   - 对于每个选项，您可以输入固定温度，或选择传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果您没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 在**单位**下，选择用于阈值比较的温度单位（°C 或 °F）。
8. 选择**保存**。

### UI 中的选项

- **`Threshold type`**：控制哪些更改会触发触发器：

  - **任何更改**：在任何更改时触发，无论方向或新值如何。
  - **高于**或**低于**（不含边界）：仅在新设定点严格高于或低于阈值时触发。设定点等于阈值时不触发。
  - **在范围内**（含边界）：在新设定点介于两个边界之间时触发。设定点等于任一边界时也会触发。
  - **超出范围**（不含边界）：在新设定点低于下限或高于上限时触发。设定点等于任一边界时不触发。

  对于每种模式，您可以输入固定温度，或引用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
- **`Unit`**：用于阈值比较的温度单位。接受 `°C` 或 `°F`。使用数值阈值时必填（使用实体引用时不需要）。默认为 `°C`。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**恒温器目标温度已更改**被称为 `climate.target_temperature_changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: climate.target_temperature_changed
  target:
    entity_id: climate.living_room
  options:
    threshold:
      type: above
      value:
        number: 22
        unit_of_measurement: "°C"
```

</details>

只要 `climate.living_room` 的目标温度更改为高于 22°C 的值，就会触发。若要在任何更改时触发（无论方向或值如何），请使用 `type: any` 并省略 `value`。

若要仅在新设定点处于节能范围内时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: climate.target_temperature_changed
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

- **`threshold`**（`map`，必需）：一个映射，定义哪种更改会触发触发器：

  - `type: any`：在任何目标温度更改时触发（无需其他键）。
  - `type: above`（不含边界）：设置一个最小值。当设定点严格高于 `value` 时触发。设定点等于 `value` 时不触发。`value` 需提供 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置一个最大值。当设定点严格低于 `value` 时触发。设定点等于 `value` 时不触发。`value` 需提供 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。当设定点介于 `value_min` 和 `value_max` 之间时触发。设定点等于任一边界时也会触发。需提供 `value_min` 和 `value_max`，每个都带 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围外条件。当设定点低于 `value_min` 或高于 `value_max` 时触发。设定点等于任一边界时不触发。需提供 `value_min` 和 `value_max`，每个都带 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。

  使用 `number` 键时，还必须包含 `unit_of_measurement` 以指定温度单位（`°C` 或 `°F`）。使用 `entity` 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位 Home Assistant 无法转换，则触发器不会做出反应。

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

  `sensor` 或 `number` 实体的当前值将用作阈值，这使您可以动态比较两个温度设定点。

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

## 背景知识

- 请使用公开目标温度属性的气候（climate）实体。
- 此触发器监控的是目标温度设定点（您希望恒温器维持的温度），而不是当前室温（实际测量的温度）。若要对测得的室温变化做出反应，请改用[温度已更改](/home-assistant/triggers/temperature.changed/)。
- 阈值类型只检查新值，而不检查更改的方向。使用**高于**时，只要新值高于阈值，触发器就会对每次更改做出反应，无论值是上升还是下降。例如，使用**高于** 22°C 时，从 25°C 更改为 23°C 会使触发器做出反应。**低于**、**在范围内**和**超出范围**的工作方式相同。
- 使用**任何更改**可在每次更改时触发，无论方向或新值落在何处。
- 若要仅在目标温度首次越过特定水平时做出反应，请改用[恒温器目标温度越过阈值](/home-assistant/triggers/climate.target_temperature_crossed_threshold/)。
- 所有温度值都会自动转换为您指定的单位。例如，如果您的恒温器以华氏度报告，但您以摄氏度配置触发器，转换会自动进行。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：记录多个恒温器上激进的目标温度更改

跟踪客厅区域的恒温器何时设置了异常高或异常低的目标温度，这可能表明存在舒适度问题或配置错误。

- **触发器**：恒温器目标温度已更改
  - **目标**：客厅区域
  - **阈值类型**：超出范围（18-24°C）
- **动作**：记录活动

<details>
<summary>记录大幅设定温度变化的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Log unusual thermostat settings"
  triggers:
    - trigger: climate.target_temperature_changed
      target:
        area_id: living_room
      options:
        threshold:
          type: outside
          value_min:
            number: 18
            unit_of_measurement: "°C"
          value_max:
            number: 24
            unit_of_measurement: "°C"
  actions:
    - action: logbook.log
      data:
        name: "Unusual thermostat setting"
        message: >
          A thermostat in the living room was set to {{ trigger.to_state.attributes.temperature }}°C.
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



- [恒温器目标温度越过阈值](/home-assistant/triggers/climate.target_temperature_crossed_threshold/)：当一个或多个恒温器的温度设定值越过阈值时触发。




- [恒温器目标湿度变化](/home-assistant/triggers/climate.target_humidity_changed/)：当一个或多个恒温器的湿度设定点发生变化时触发。
