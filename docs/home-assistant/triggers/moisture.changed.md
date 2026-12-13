---
title: 湿度含量变化
trigger: moisture.changed
domain: moisture
description: 当一个或多个湿度含量值发生变化时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - moisture.crossed_threshold
  - moisture.detected
  - moisture.cleared
search: false
---

# 湿度含量变化

**湿度含量变化**触发器在湿度读数发生变化后触发。花盆中的土壤湿度会随着土壤变干而缓慢下降，浇水后上升，或在条件稳定时保持在目标区间内。使用阈值类型来筛选哪些变化对你的自动化有意义。

使用**湿度含量变化**来记录土壤湿度趋势、在土壤过于干燥时触发植物浇水，或在读数发生可能预示问题的变化时向你发出警报。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**湿度含量变化**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择湿度传感器（例如土壤湿度探头）。你也可以选择一个区域、一个设备或一个标签。
5. 从该目标显示的触发器中，选择**湿度含量变化**。
6. 在**阈值类型**下，配置哪种类型的变化会触发触发器：
   - 选择**任意变化**，在任何变化时触发，无论方向或新值如何。
   - 选择**高于**或**低于**并输入一个值，仅当新读数高于或低于该值时触发。
   - 选择**在范围内**并输入下限和上限，仅当新读数落在该范围内时触发。
   - 选择**在范围外**并输入下限和上限，仅当新读数在该范围之外时触发。
   - 对于每个选项，你可以输入一个固定的百分比（0–100%），选择一个传感器实体，或一个[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果你还没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 选择**保存**。

### 用户界面中的选项

- **`Threshold type`**：控制哪些变化会触发触发器：

  - **任意变化**：在任何变化时触发，无论方向或新值如何。
  - **高于**或**低于**（不含边界）：仅当新读数严格高于或低于阈值时触发。等于阈值的读数不会触发。
  - **在范围内**（含边界）：当新读数介于两个边界之间时触发。等于任一边界的读数会触发。
  - **在范围外**（不含边界）：当新读数低于下限或高于上限时触发。等于任一边界的读数不会触发。

  对于每种模式，你可以输入一个固定的百分比（0–100%），或引用一个传感器实体或一个[数字辅助元素](/home-assistant/integrations/input_number/)实体。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**湿度含量变化**被称为 `moisture.changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: moisture.changed
  target:
    entity_id: sensor.fiddle_leaf_soil_moisture
  options:
    threshold:
      type: below
      value:
        number: 25
```

</details>

只要琴叶榕的土壤湿度传感器移动到低于 25% 的值，就会触发。

要仅在读数保持在目标范围内时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: moisture.changed
  target:
    entity_id:
      - sensor.tomato_soil_moisture
      - sensor.basil_soil_moisture
  options:
    threshold:
      type: between
      value_min:
        number: 40
      value_max:
        number: 70
```

</details>

要使用数字辅助元素作为动态阈值，无需编辑自动化即可调整：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: moisture.changed
  target:
    entity_id: sensor.fiddle_leaf_soil_moisture
  options:
    threshold:
      type: below
      value:
        entity: input_number.plant_dry_threshold
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：一个映射，定义哪种类型的变化会触发触发器：

  - `type: any`：在任何湿度变化时触发（无需其他键）。
  - `type: above`（不含边界）：设置一个最小值。当读数严格高于 `value` 时触发。等于 `value` 的读数不会触发。`value` 需提供 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置一个最大值。当读数严格低于 `value` 时触发。等于 `value` 的读数不会触发。`value` 需提供 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。当读数介于 `value_min` 和 `value_max` 之间时触发。等于任一边界的读数会触发。`value_min` 和 `value_max` 各需提供 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围外区间。当读数低于 `value_min` 或高于 `value_max` 时触发。等于任一边界的读数不会触发。`value_min` 和 `value_max` 各需提供 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 moisture sensor。

- **实体**：一个特定的 moisture sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 moisture sensor。
- **区域**：某个房间或区域中的所有 moisture sensor。
- **楼层**：某个楼层上的所有 moisture sensor。
- **标签**：共享某个标签的所有 moisture sensor。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 moisture sensor。

### 触发器变量

当触发器响应时，`trigger` 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。

以下触发器专用变量可用：

- `trigger.entity_id`：使触发器响应的实体的实体 ID。
- `trigger.from_state`：该实体的上一个状态对象。
- `trigger.to_state`：该实体的新状态对象。
- `trigger.for`：表示触发条件被满足时长的 Timedelta 对象（如适用）。

例如，在动作中使用 `{{ trigger.to_state.name }}`，以便在通知中包含使触发器响应的实体的名称。

`trigger` 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。

## 值得了解

- 此触发器适用于具有 **moisture** 设备类别的传感器，例如土壤湿度探头。对于干湿泄漏传感器，请改用[检测到湿度](/home-assistant/triggers/moisture.detected/)或[湿度消除](/home-assistant/triggers/moisture.cleared/)。
- 如果你使用实体作为阈值，其实体必须使用 `%` 作为单位。如果单位不同或没有单位，触发器不会响应。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，无论数值是上升还是下降，触发器都会响应。例如，使用**高于** 30% 时，从 45% 变为 35% 会使触发器响应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任意变化**可在每次变化时触发，无论方向或新值落在何处。
- 要仅在湿度首次越过特定水平时响应，请改用[湿度含量越过阈值](/home-assistant/triggers/moisture.crossed_threshold/)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当土壤变干时给植物浇水

当室内植物的土壤湿度降至 25% 以下时，短暂打开连接到小型水泵的智能插座来浇水。

- **触发器**：湿度含量变化
  - **目标**：土壤湿度传感器
  - **阈值类型**：低于 25%
- **动作**：打开开关（浇水水泵）

<details>
<summary>自动浇花的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Water the fiddle leaf when soil is dry"
  triggers:
    - trigger: moisture.changed
      target:
        entity_id: sensor.fiddle_leaf_soil_moisture
      options:
        threshold:
          type: below
          value:
            number: 25
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.plant_pump
    - delay: "00:00:10"
    - action: switch.turn_off
      target:
        entity_id: switch.plant_pump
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



- [湿度含量越过阈值](/home-assistant/triggers/moisture.crossed_threshold/)：当一个或多个湿度含量值越过阈值时触发。




- [检测到水汽](/home-assistant/triggers/moisture.detected/)：当一个或多个水汽传感器开始检测到水汽时触发。




- [水浸解除](/home-assistant/triggers/moisture.cleared/)：当一个或多个水浸传感器停止检测到水浸时触发。
