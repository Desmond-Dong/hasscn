---
title: 氡浓度变化
trigger: air_quality.radon_changed
domain: air_quality
description: 当一个或多个氡浓度发生变化时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - air_quality.radon_crossed_threshold
search: false
---

# 氡浓度变化

**氡浓度变化**（Radon level changed）触发器在一个或多个空气质量传感器上的氡读数发生变化后触发。氡是一种天然存在的放射性气体，从土壤中上升，并通过地板和墙壁的裂缝与缝隙渗入建筑物，因此它往往聚集在地下室、管线空间和一楼房间中。氡既看不见也闻不到，长期暴露于高浓度氡会增加患肺癌的风险。室内氡浓度还会随着通风、天气和土壤条件在一天中上下波动，因此实时传感器提供的信息远比一次性检测要多得多。

使用阈值类型来决定哪些变化是重要的。可以在任何变化时触发以跟踪趋势，也可以仅当新读数高于或低于您选择的某个水平时触发。想象一下，一旦读数超过您的限值，地下室通风风扇就自动开启，或者在浓度持续偏高时收到包含最新数值的通知。氡传感器以贝克勒尔每立方米（Bq/m³）或皮居里每升（pCi/L）为单位报告。您可以用任一单位设置阈值，Home Assistant 会自动在两者之间进行换算。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 Radon level changed：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 radon sensor 所在的区域（例如您的 basement or bedroom）。您也可以选择设备、特定实体或标签。当您以多个实体为目标（通过区域、标签或多个实体选择）时，只要其中任何一个发生变化，触发器就会触发。
5. 在该目标显示的触发器中，选择 Radon level changed。
6. 在 **阈值类型** 下，配置何种变化会触发触发器：
   - 选择 **任意变化**，无论方向或新值如何，任何变化都会触发。
   - 选择 **高于** 或 **低于** 并输入一个数值，仅当新读数高于或低于该数值时触发。
   - 选择 **在范围内** 并输入下限和上限，仅当新读数落在该范围内时触发。
   - 选择 **在范围外** 并输入下限和上限，仅当新读数超出该范围时触发。
   - 对于每个选项，您可以输入 a fixed radon concentration，或选择一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果您没有数字辅助元素，可以通过选择 **创建新的数字辅助元素** 来创建一个。

7. 在 **单位** 下，选择用于阈值比较的 radon unit(Bq/m³ or pCi/L)。

8. 选择 **保存**。

### 界面中的选项

- **`阈值类型`**：控制哪些变化会触发该触发器：

  - **任何变化**：发生任何变化时都会触发，无论方向或新值如何。
  - **高于**或**低于**（不含边界）：仅当新读数严格高于或低于阈值时触发。等于阈值的读数不会触发该触发器。
  - **在范围内**（含边界）：当新读数介于两个边界之间时触发。等于任一边界的读数会触发该触发器。
  - **在范围外**（不含边界）：当新读数低于下边界或高于上边界时触发。等于任一边界的读数不会触发该触发器。

  对于每种模式，您都可以输入 a fixed radon concentration，或引用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
- **`单位`**：用于阈值比较的 radon unit。接受 `Bq/m³` or `pCi/L`。使用数值阈值时必填（使用实体引用时无需填写）。 默认值为 `Bq/m³`。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `air_quality.radon_changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: air_quality.radon_changed
  target:
    entity_id: sensor.basement_radon
  options:
    threshold:
      type: above
      value:
        number: 100
        unit_of_measurement: "Bq/m³"
```

</details>

只要地下室氡传感器的读数变化为高于 100 Bq/m³ 的值，就会触发。如果传感器以 pCi/L 为单位报告，Home Assistant 会在比较之前先对读数进行换算。

要在每次变化时触发，无论方向或新值如何，请使用 `type: any` 并省略 `value`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: air_quality.radon_changed
  target:
    entity_id: sensor.basement_radon
  options:
    threshold:
      type: any
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：一个映射，定义哪种变化会触发触发器：

  - `type: any`：任何变化都会触发（无需其他键）。
  - `type: above`（不含边界）：设置最小值。当读数严格大于 `value` 时触发。等于 `value` 的读数不会触发。为 `value` 提供一个 `number` 键（用于 literal radon concentration）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置最大值。当读数严格小于 `value` 时触发。等于 `value` 的读数不会触发。为 `value` 提供一个 `number` 键（用于 literal radon concentration）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。当读数介于 `value_min` 和 `value_max` 之间时触发。等于任一边界的读数都会触发。提供 `value_min` 和 `value_max`，每个都带有一个 `number` 键（用于 literal radon concentration）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围之外。当读数低于 `value_min` 或高于 `value_max` 时触发。等于任一边界的读数不会触发。提供 `value_min` 和 `value_max`，每个都带有一个 `number` 键（用于 literal radon concentration）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。

  使用 `number` 键时，还必须包含 `unit_of_measurement` 以指定 radon unit(`Bq/m³` or `pCi/L`)。使用 `entity` 键时，单位取自实体本身，因此实体必须以 `Bq/m³` or `pCi/L` 报告其单位。

  例如:

  ```yaml
  threshold:
    type: outside
    value_min:
      entity: "input_number.radon_reference_level"
    value_max:
      number: "300"
      unit_of_measurement: "Bq/m³"
  ```

  `sensor` 或 `number` 实体的当前值会被用作阈值，从而可以动态比较两个读数。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 radon sensor。

- **实体**：一个特定的 radon sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 radon sensor。
- **区域**：某个房间或区域中的所有 radon sensor。
- **楼层**：某个楼层上的所有 radon sensor。
- **标签**：共享某个标签的所有 radon sensor。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 radon sensor。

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

- 使用带有氡设备类别的传感器作为目标。
- 如果您使用实体作为阈值，它必须以 `Bq/m³` 或 `pCi/L` 作为其测量单位报告。没有这些单位之一的用户创建的数字 辅助元素 辅助元素（helper）不能用作阈值，触发器也不会触发。
- 氡传感器以 `Bq/m³` 或 `pCi/L` 为单位报告。您可以用任一单位设置阈值，Home Assistant 会在比较之前将传感器读数和阈值换算为相同单位，因此以 pCi/L 报告的传感器可以与以 Bq/m³ 设置的阈值配合使用，反之亦然。1 pCi/L 等于 37 Bq/m³。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，触发器就会对每次变化做出反应，无论数值是上升还是下降。例如，设置为**高于** 100 Bq/m³ 时，从 200 Bq/m³ 变为 150 Bq/m³ 也会使触发器做出反应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任何变化**可在每次变化时触发，无论方向或新值落在何处。
- 触发器仅在传感器从已知的有效状态发生转变时触发。如果传感器从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 各国对室内氡的指导标准有所不同。通常引用的参考水平在 100 Bq/m³ 到 300 Bq/m³ 之间，而 4 pCi/L（约 150 Bq/m³）是广泛使用的行动水平。氡浓度每小时、每季都在波动，因此在决定采取治理措施之前，请查看长期平均值，并查阅适用于您所在地区的指导标准。
- 若要仅在氡首次越过特定水平时做出反应，请改用 [氡浓度越过阈值](/home-assistant/triggers/air_quality.radon_crossed_threshold/)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在氡浓度持续偏高时保持地下室通风

氡会聚集在住宅中最低、通风最差的部分。此自动化会在每次收到高于 100 Bq/m³ 的新读数时打开地下室通风风扇，因此只要浓度偏高，风扇就会保持开启，即使有人手动将其关闭。

- **触发器**：氡浓度变化
  - **目标**：地下室氡传感器
  - **阈值类型**：高于（100 Bq/m³）
- **动作**：打开风扇

<details>
<summary>由氡气驱动的地下室通风的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Ventilate basement while radon is high"
  triggers:
    - trigger: air_quality.radon_changed
      target:
        entity_id: sensor.basement_radon
      options:
        threshold:
          type: above
          value:
            number: 100
            unit_of_measurement: "Bq/m³"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.basement_ventilation
```

</details>

</details>

### 自动化：当任一房间高于 4 pCi/L 时获取最新读数

如果您在多个房间中都有氡传感器，此自动化会在任一传感器报告高于 4 pCi/L 的数值时，向您发送该传感器的当前读数。阈值以 pCi/L 设置，Home Assistant 会自动换算以 Bq/m³ 报告的传感器的读数。

- **触发器**：氡浓度变化
  - **目标**：所有氡传感器（按标签）
  - **阈值类型**：高于（4 pCi/L）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>氡气读数偏高通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify on elevated radon reading"
  triggers:
    - trigger: air_quality.radon_changed
      target:
        label_id: radon_sensors
      options:
        threshold:
          type: above
          value:
            number: 4
            unit_of_measurement: "pCi/L"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Elevated radon level"
        message: >
          {{ trigger.to_state.name }} reports
          {{ trigger.to_state.state }}
          {{ trigger.to_state.attributes.unit_of_measurement }}.
          Consider airing out the room.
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



- [氡浓度超过阈值](/home-assistant/triggers/air_quality.radon_crossed_threshold/)：当一个或多个氡浓度超过阈值时触发。
