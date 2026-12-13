---
title: 挥发性有机化合物比率变化
trigger: air_quality.voc_ratio_changed
domain: air_quality
description: 当一个或多个挥发性有机化合物比率发生变化时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - air_quality.voc_ratio_crossed_threshold
search: false
---

# 挥发性有机化合物比率变化

**挥发性有机化合物比率变化**（Volatile organic compounds ratio changed）触发器在一个或多个空气质量传感器上的 <abbr title="volatile organic compounds">VOC</abbr> 比率读数发生变化后触发。有些传感器以比率形式报告 VOC：即它们在空气中所占的份额，单位为十亿分比（ppb）或百万分比（ppm），而不是以 μg/m³ 为单位的质量。比率上升意味着空气质量正在变差。它特别适合用于长期跟踪新家具、新刷的油漆或清洁产品的挥发物释放。

想象一下，当你打扫完客厅后，空气质量一开始下降你就立即收到通知，这样你就知道该开窗通风了。使用此触发器可以实现通风自动化、发送警报或记录趋势。使用阈值类型来筛选哪些变化对你的自动化有意义。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 Volatile organic compounds ratio changed：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 VOC ratio sensor 所在的区域（例如您的 living room or bedroom）。您也可以选择设备、特定实体或标签。当您以多个实体为目标（通过区域、标签或多个实体选择）时，只要其中任何一个发生变化，触发器就会触发。
5. 在该目标显示的触发器中，选择 Volatile organic compounds ratio changed。
6. 在 **阈值类型** 下，配置何种变化会触发触发器：
   - 选择 **任意变化**，无论方向或新值如何，任何变化都会触发。
   - 选择 **高于** 或 **低于** 并输入一个数值，仅当新读数高于或低于该数值时触发。
   - 选择 **在范围内** 并输入下限和上限，仅当新读数落在该范围内时触发。
   - 选择 **在范围外** 并输入下限和上限，仅当新读数超出该范围时触发。
   - 对于每个选项，您可以输入 a fixed level，或选择一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果您没有数字辅助元素，可以通过选择 **创建新的数字辅助元素** 来创建一个。

7. 在 **单位** 下，选择用于阈值比较的 ratio unit(ppb or ppm)。

8. 选择 **保存**。

### 用户界面中的选项

- **`阈值类型`**：控制哪些变化会触发该触发器：

  - **任何变化**：发生任何变化时都会触发，无论方向或新值如何。
  - **高于**或**低于**（不含边界）：仅当新读数严格高于或低于阈值时触发。等于阈值的读数不会触发该触发器。
  - **在范围内**（含边界）：当新读数介于两个边界之间时触发。等于任一边界的读数会触发该触发器。
  - **在范围外**（不含边界）：当新读数低于下边界或高于上边界时触发。等于任一边界的读数不会触发该触发器。

  对于每种模式，您都可以输入 a fixed level，或引用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
- **`单位`**：用于阈值比较的 ratio unit。接受 `ppb` or `ppm`。使用数值阈值时必填（使用实体引用时无需填写）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `air_quality.voc_ratio_changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: air_quality.voc_ratio_changed
  target:
    entity_id: sensor.living_room_voc_ratio
  options:
    threshold:
      type: above
      value:
        number: 150
        unit_of_measurement: "ppb"
```

</details>

每当客厅的 VOC 比率变为高于 150 ppb 的值时，就会触发。若要在任何变化时触发，请使用 `type: any` 并省略 `value`。

### YAML 中的选项

- **`threshold`**（`map`，必需）：一个映射，定义哪种变化会触发触发器：

  - `type: any`：任何变化都会触发（无需其他键）。
  - `type: above`（不含边界）：设置最小值。当读数严格大于 `value` 时触发。等于 `value` 的读数不会触发。为 `value` 提供一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置最大值。当读数严格小于 `value` 时触发。等于 `value` 的读数不会触发。为 `value` 提供一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。当读数介于 `value_min` 和 `value_max` 之间时触发。等于任一边界的读数都会触发。提供 `value_min` 和 `value_max`，每个都带有一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围之外。当读数低于 `value_min` 或高于 `value_max` 时触发。等于任一边界的读数不会触发。提供 `value_min` 和 `value_max`，每个都带有一个 `number` 键（用于 literal number）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。

  使用 `number` 键时，还必须包含 `unit_of_measurement` 以指定 ratio unit(`ppb` or `ppm`)。When using the `entity` key, Home Assistant converts the value from the entity's unit: `ppb`, `ppm`, or `%`. An entity without a unit is read as a plain ratio, so 150 ppb is `0.00000015`.

  例如:

  ```yaml
  threshold:
    type: outside
    value_min:
      entity: "input_number.voc_ratio_alert_level"
    value_max:
      number: "60"
      unit_of_measurement: "ppb"
  ```

  `sensor` 或 `number` 实体的当前值会被用作阈值，从而可以动态比较两个读数。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 volatile organic compounds ratio sensor。

- **实体**：一个特定的 volatile organic compounds ratio sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 volatile organic compounds ratio sensor。
- **区域**：某个房间或区域中的所有 volatile organic compounds ratio sensor。
- **楼层**：某个楼层上的所有 volatile organic compounds ratio sensor。
- **标签**：共享某个标签的所有 volatile organic compounds ratio sensor。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 volatile organic compounds ratio sensor。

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

- VOC 比率提供的是相对读数。比率上升意味着空气质量相对于传感器的基线正在恶化。
- 阈值类型控制哪些变化会触发触发器。使用 **Above**（高于）或 **Below**（低于）仅在新比率高于或低于某个值时触发，使用 **In range**（在范围内）仅在其位于某个范围内时触发，使用 **Outside range**（在范围外）仅在其位于某个范围外时触发。使用 **Any change**（任何变化）则在每次变化时触发。
- 若只想在 VOC 比率朝某个方向越过特定值时作出反应，请改用 [挥发性有机化合物比率越过阈值](/home-assistant/triggers/air_quality.voc_ratio_crossed_threshold/)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：客厅空气质量变化时发出警报

也许有人刚喷了清洁剂，或者新沙发正在释放挥发物。当客厅的 VOC 比率变为高于 150 ppb 的值时，此自动化会发送通知，这样你就知道该查明原因并打开窗户了。

- **触发器**：挥发性有机化合物比率变化
  - **目标**：客厅 VOC 比率传感器
  - **阈值类型**：高于 150 ppb
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>VOC 比率告警的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert on VOC ratio change"
  triggers:
    - trigger: air_quality.voc_ratio_changed
      target:
        entity_id: sensor.living_room_voc_ratio
      options:
        threshold:
          type: above
          value:
            number: 150
            unit_of_measurement: "ppb"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "VOC ratio changed"
        message: "The VOC ratio in the living room is above 150 ppb. Check ventilation."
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



- [挥发性有机化合物比率越过阈值](/home-assistant/triggers/air_quality.voc_ratio_crossed_threshold/)：当一个或多个挥发性有机化合物比率越过阈值时触发。
