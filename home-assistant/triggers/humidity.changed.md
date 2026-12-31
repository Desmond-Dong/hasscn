> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 相对湿度变化

**相对湿度变化**触发器在湿度读数发生变化后触发。淋浴后浴室的湿度会缓慢上升，温室中的湿度会在夜间攀升，而在干燥的午后阳光暴晒时湿度会下降。使用阈值类型来筛选哪些变化对你的自动化有意义。

阈值类型控制新读数必须落在什么范围内触发器才会触发。你可以要求新值高于某个水平、低于某个水平、在某个范围内，或在某个范围之外。你也可以选择**任意变化**，在任何变化时都触发。

使用**相对湿度变化**来记录湿度趋势、当房间空气明显变得更潮湿时触发风扇，或在传感器读数出现可能预示问题的变化时提醒你。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 Relative humidity changed：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。

2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。

3. 在 **当** 部分，选择 **添加触发器**。

4. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 humidity sensor 所在的区域（例如您的 bathroom or bedroom）。您也可以选择设备、特定实体或标签。当您以多个实体为目标（通过区域、标签或多个实体选择）时，只要其中任何一个发生变化，触发器就会触发。

5. 在该目标显示的触发器中，选择 Relative humidity changed。

6. 在 **阈值类型** 下，配置何种变化会触发触发器：
   - 选择 **任意变化**，无论方向或新值如何，任何变化都会触发。
   - 选择 **高于** 或 **低于** 并输入一个数值，仅当新读数高于或低于该数值时触发。
   - 选择 **在范围内** 并输入下限和上限，仅当新读数落在该范围内时触发。
   - 选择 **在范围外** 并输入下限和上限，仅当新读数超出该范围时触发。
   - 对于每个选项，您可以输入 a fixed percentage (0–100%)，或选择一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/index.md)实体作为阈值。
     - 如果您没有数字辅助元素，可以通过选择 **创建新的数字辅助元素** 来创建一个。

7. 选择 **保存**。

### 用户界面中的选项

- **`阈值类型`**：控制哪些变化会触发该触发器：

  - **任何变化**：发生任何变化时都会触发，无论方向或新值如何。
  - **高于**或**低于**（不含边界）：仅当新读数严格高于或低于阈值时触发。等于阈值的读数不会触发该触发器。
  - **在范围内**（含边界）：当新读数介于两个边界之间时触发。等于任一边界的读数会触发该触发器。
  - **在范围外**（不含边界）：当新读数低于下边界或高于上边界时触发。等于任一边界的读数不会触发该触发器。

  对于每种模式，您都可以输入 a fixed percentage (0–100%)，或引用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/index.md)实体。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

在 YAML 中，**相对湿度变化**表示为 `humidity.changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: humidity.changed
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: above
      value:
        number: 5
```

</details>

只要卧室湿度传感器的读数变为高于 5% 的值，就会触发。若要在任何变化时触发（无论方向或数值如何），请使用 `type: any` 并省略 `value`。

若只在新读数处于舒适范围内时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: humidity.changed
  target:
    entity_id:
      - sensor.bedroom_humidity
      - sensor.bathroom_humidity
  options:
    threshold:
      type: between
      value_min:
        number: 40
      value_max:
        number: 60
```

</details>

只要任一湿度传感器变为舒适范围（40-60%）内的值，就会触发。

若只在新读数超出舒适范围时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: humidity.changed
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: outside
      value_min:
        number: 40
      value_max:
        number: 60
```

</details>

若要使用数字辅助元素（number helper）作为动态阈值，无需编辑自动化即可调整：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: humidity.changed
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: above
      value:
        entity: input_number.humidity_alert_threshold
```

</details>

若要监控某个区域内的所有湿度传感器，并在任一传感器变化到舒适范围之外时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: humidity.changed
  target:
    area_id: basement
  options:
    threshold:
      type: outside
      value_min:
        number: 40
      value_max:
        number: 60
```

</details>

只要地下室区域内的任一湿度传感器变为 40-60% 范围之外的值，就会触发。

### YAML 中的选项

- **`threshold`**（`map`，必需）：一个映射，定义哪种变化会触发触发器：

  - `type: any`：任何变化都会触发（无需其他键）。
  - `type: above`（不含边界）：设置最小值。当读数严格大于 `value` 时触发。等于 `value` 的读数不会触发。为 `value` 提供一个 `number` 键（用于 literal percentage 0–100）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置最大值。当读数严格小于 `value` 时触发。等于 `value` 的读数不会触发。为 `value` 提供一个 `number` 键（用于 literal percentage 0–100）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。当读数介于 `value_min` 和 `value_max` 之间时触发。等于任一边界的读数都会触发。提供 `value_min` 和 `value_max`，每个都带有一个 `number` 键（用于 literal percentage 0–100）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围之外。当读数低于 `value_min` 或高于 `value_max` 时触发。等于任一边界的读数不会触发。提供 `value_min` 和 `value_max`，每个都带有一个 `number` 键（用于 literal percentage 0–100）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 humidity sensor, thermostat, humidifier, or weather entity。

- **实体**：一个特定的 humidity sensor, thermostat, humidifier, or weather entity，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 humidity sensor, thermostat, humidifier, or weather entity。
- **区域**：某个房间或区域中的所有 humidity sensor, thermostat, humidifier, or weather entity。
- **楼层**：某个楼层上的所有 humidity sensor, thermostat, humidifier, or weather entity。
- **标签**：共享某个标签的所有 humidity sensor, thermostat, humidifier, or weather entity。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 humidity sensor, thermostat, humidifier, or weather entity。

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

- 使用气候（climate）实体、加湿器实体、天气实体，或带有湿度设备类别的传感器。
- 气候、加湿器和天气实体必须公开当前湿度属性。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，无论数值是上升还是下降，触发器都会响应。例如，使用**高于** 60% 时，从 75% 变为 65% 也会使触发器响应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任意变化**可在每次变化时触发，无论方向或新值落在何处。
- 若只在湿度首次越过特定水平时响应，请改用[相对湿度越过阈值](/home-assistant/triggers/humidity.crossed_threshold/index.md)。
- 将此触发器与后续条件中的[相对湿度](/home-assistant/conditions/humidity.is_value/index.md)配合使用，以在继续自动化之前验证读数是否满足阈值。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：淋浴后运行浴室风扇

淋浴后，浴室的湿度会迅速飙升。此自动化在任一浴室湿度传感器升至 70% 以上时打开浴室风扇，防止房间变得潮湿。

- **触发器**：相对湿度变化
  - **目标**：浴室和淋浴间湿度传感器
  - **阈值类型**：高于 70%
- **动作**：打开风扇
  - **目标**：fan.bathroom

<details>
<summary>淋浴后排风扇的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Run bathroom fan on humidity spike"
  triggers:
    - trigger: humidity.changed
      target:
        entity_id:
          - sensor.bathroom_humidity
          - sensor.shower_humidity
      options:
        threshold:
          type: above
          value:
            number: 70
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bathroom
```

</details>

</details>

### 自动化：记录温室中的湿度变化

通过在读数变化时发送通知，跟踪温室中的湿度在一天中的变化幅度。

- **触发器**：相对湿度变化
  - **目标**：温室湿度传感器
  - **阈值类型**：任意变化
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>温室湿度记录的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Log greenhouse humidity changes"
  triggers:
    - trigger: humidity.changed
      target:
        entity_id: sensor.greenhouse_humidity
      options:
        threshold:
          type: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Greenhouse humidity changed significantly."
```

</details>

</details>

### 自动化：湿度变化超过舒适水平时提醒

每当卧室湿度变化到超过你个人舒适阈值时发送通知。使用数字辅助元素作为阈值，以便你可以通过用户界面轻松调整你偏好的水平。

- **触发器**：相对湿度变化
  - **目标**：卧室湿度传感器
  - **阈值类型**：高于（实体：舒适湿度阈值）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>使用数值辅助实体作为阈值的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert when humidity changes above comfort level"
  triggers:
    - trigger: humidity.changed
      target:
        entity_id: sensor.bedroom_humidity
      options:
        threshold:
          type: above
          value:
            entity: input_number.comfort_humidity_threshold
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >-
          Bedroom humidity is now {{ trigger.to_state.state }}%, above
          your comfort threshold.
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::

## 相关触发器

探索相关触发器：

- [相对湿度越过阈值](/home-assistant/triggers/humidity.crossed_threshold/index.md)：当一个或多个相对湿度值越过阈值时触发。
