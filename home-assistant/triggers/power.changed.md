> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 功率变化

**功率变化**（Power changed）触发器在功率读数发生变化且新值符合你设置的条件时触发。你可以对任何变化做出反应，也可以仅在新读数高于或低于某个限值时触发，或者仅在新读数落在某个范围内或范围外时触发。

当你想立即对最新的功率读数做出反应时，请使用**功率变化**，例如在电器开始消耗明显功率时收到提醒，或在电路超出其正常工作范围时得到通知。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**功率变化**：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**（When）部分，选择**添加触发器**。
4. 选择你要监控的对象。在**按目标**（By target）下（参见[目标](#targets)），选择你的功率传感器所在的区域。你也可以选择设备、特定实体或标签。
5. 在该目标显示的触发器中，选择**功率变化**。
6. 在**阈值类型**（Threshold type）下，配置哪种变化会触发该触发器：
   - 选择**任何变化**（Any change），在任何功率变化时触发。
   - 选择**高于**（Above）或**低于**（Below）并输入一个值，仅在新读数高于或低于该值时触发。
   - 选择**在范围内**（In range）并输入下限和上限，仅在新读数落在该范围内时触发。
   - 选择**在范围外**（Outside range）并输入下限和上限，仅在新读数落在该范围外时触发。
   - 对于每个选项，你可以输入固定的功率值，选择一个传感器或数字实体，或选择一个用户创建的[数字辅助元素](/home-assistant/integrations/input_number/index.md)作为阈值。
7. 选择**保存**。

### 用户界面中的选项

- **`Threshold type`**：控制哪些变化会触发该触发器：

  - **任何变化**：任何变化都会触发，与方向或新值无关。
  - **高于**或**低于**（不含边界）：仅在新读数严格高于或低于阈值时触发。读数等于阈值时不触发。
  - **在范围内**（含边界）：新读数介于两个边界之间时触发。读数等于任一边界时也会触发。
  - **在范围外**（不含边界）：新读数低于下限或高于上限时触发。读数等于任一边界时不触发。

  对于每种模式，你可以输入固定的功率值，或引用一个传感器实体、数字实体，或用户创建的[数字辅助元素](/home-assistant/integrations/input_number/index.md)。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

在 YAML 中，**功率变化**表示为 `power.changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: power.changed
  target:
    entity_id: sensor.washing_machine_power
  options:
    threshold:
      type: above
      value:
        number: 10
        unit_of_measurement: "W"
```

</details>

只要洗衣机功率读数变化为高于 10 W 的值，就会触发。若要在任何变化时触发（与方向或值无关），请使用 `type: any` 并省略 `value`。

若要仅在新读数落在正常工作范围内时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: power.changed
  target:
    entity_id: sensor.server_rack_power
  options:
    threshold:
      type: between
      value_min:
        number: 150
        unit_of_measurement: "W"
      value_max:
        number: 350
        unit_of_measurement: "W"
```

</details>

只要机架功率读数变化为介于 150 W 和 350 W 之间的值，就会触发。

要使用用户创建的 辅助元素 作为动态阈值，无需编辑自动化即可调整：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: power.changed
  target:
    entity_id: sensor.oven_power
  options:
    threshold:
      type: above
      value:
        entity: input_number.high_power_alert_threshold
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：一个映射，定义哪种变化会触发该触发器：

  - `type: any`：任何功率变化都会触发（无需其他键）。
  - `type: above`（不含边界）：设置一个最小值。新读数严格高于 `value` 时触发。读数等于 `value` 时不触发。`value` 可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或提供 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置一个最大值。新读数严格低于 `value` 时触发。读数等于 `value` 时不触发。`value` 可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或提供 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。新读数介于 `value_min` 和 `value_max` 之间时触发。读数等于任一边界时也会触发。`value_min` 和 `value_max` 各自可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或提供 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围外条件。新读数低于 `value_min` 或高于 `value_max` 时触发。读数等于任一边界时不触发。`value_min` 和 `value_max` 各自可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或提供 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。

  使用字面数字时，请添加 `unit_of_measurement`，并使用支持的功率单位之一。

  支持的单位有 `mW`、`W`、`kW`、`MW`、`GW`、`TW` 和 `BTU/h`。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 power sensor。

- **实体**：一个特定的 power sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 power sensor。
- **区域**：某个房间或区域中的所有 power sensor。
- **楼层**：某个楼层上的所有 power sensor。
- **标签**：共享某个标签的所有 power sensor。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 power sensor。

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

- 当你想在最新读数变化后对其做出反应时，请使用**功率变化**。如果你只需要在读数进入或离开某个阈值区域时做出反应，请改用[功率越过阈值](/home-assistant/triggers/power.crossed_threshold/index.md)。
- 支持的阈值可以使用固定值、具有功率设备类别的传感器、具有功率设备类别的数字实体，或来自[数字输入集成](/home-assistant/integrations/input_number/index.md)的用户创建的 辅助元素。
- 支持的功率单位有 `mW`、`W`、`kW`、`MW`、`GW`、`TW` 和 `BTU/h`。
- 如果目标实体处于 `unknown` 或 `unavailable` 状态，则在其重新报告有效的功率值之前无法触发该触发器。
- 此触发器适用于具有功率设备类别的传感器。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：烘干机开始耗电时打开状态灯

当烘干机功率变化为高于 20 W 的值时，打开一盏状态灯，以便你看到洗涤周期正在运行。

- **触发器**：功率变化
  - **目标**：烘干机功率传感器
  - **阈值类型**：高于 20 W
- **动作**：打开灯
  - **目标**：light.utility_room_status

<details>
<summary>烘干机运行状态灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on dryer status light when a cycle starts"
  triggers:
    - trigger: power.changed
      target:
        entity_id: sensor.dryer_power
      options:
        threshold:
          type: above
          value:
            number: 20
            unit_of_measurement: "W"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.utility_room_status
```

</details>

</details>

### 自动化：机架功率超出正常范围时发送通知

当机架功率变化为 150 W 至 350 W 范围之外的值时，发送通知，以便你检查是否发生了意外情况。

- **触发器**：功率变化
  - **目标**：机架功率传感器
  - **阈值类型**：在范围外（150-350 W）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>机架功率警报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert when server rack power leaves its normal range"
  triggers:
    - trigger: power.changed
      target:
        entity_id: sensor.server_rack_power
      options:
        threshold:
          type: outside
          value_min:
            number: 150
            unit_of_measurement: "W"
          value_max:
            number: 350
            unit_of_measurement: "W"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Server rack power moved outside its normal range."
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

- [功率越过阈值](/home-assistant/triggers/power.crossed_threshold/index.md)：当一个或多个功率值越过阈值时触发。
