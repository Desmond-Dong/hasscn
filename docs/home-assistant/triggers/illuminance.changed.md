---
title: 照度变化
trigger: illuminance.changed
domain: illuminance
description: 当一个或多个照度值发生变化时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - illuminance.crossed_threshold
  - illuminance.detected
  - illuminance.cleared
search: false
---

# 照度变化

**照度变化**（Illuminance changed）触发器在光照水平读数发生变化后触发。早晨的阳光照进卧室、台灯打开，或者云层遮蔽露台，这些都会表现为照度变化。使用阈值类型来筛选哪些变化对你的自动化有意义。

阈值类型控制新读数必须落在什么范围内触发器才会触发。你可以要求新值高于某个水平、低于某个水平、在某个范围内，或在某个范围之外。发生变化的实体必须是照度传感器。你可以使用带有照度设备类别的数字实体（number entity）作为阈值。

使用**照度变化**来记录光照趋势、在房间明显变亮或变暗时做出反应，或根据环境光照条件协调窗帘和照明。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**照度变化**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择你的光照传感器所在的区域（例如客厅或后院）。你也可以选择设备、特定实体或标签。当你以多个实体为目标（通过区域、标签或多个实体选择）时，只要其中任何一个发生变化，触发器就会触发。
5. 从该目标显示的触发器中，选择**照度变化**。
6. 在**阈值类型**下，配置哪种类型的变化会触发触发器：
   - 选择**任意变化**，在任何变化时触发，无论方向或新值如何。
   - 选择**高于**或**低于**并输入一个值，仅当新读数高于或低于该值时触发。
   - 选择**在范围内**并输入下限和上限，仅当新读数落在该范围内时触发。
   - 选择**在范围外**并输入下限和上限，仅当新读数在该范围之外时触发。
   - 对于每个选项，你可以输入以勒克斯（lux）为单位的固定值、选择传感器实体、选择数字实体，或选择[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果你还没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 选择**保存**。

### 用户界面中的选项

- **`Threshold type`**：控制哪些变化会触发触发器：

  - **任意变化**：在任何变化时触发，无论方向或新值如何。
  - **高于**或**低于**（不含边界）：仅当新读数严格高于或低于阈值时触发。读数等于阈值时不触发。
  - **在范围内**（含边界）：当新读数介于两个边界之间时触发。读数等于任一边界时也会触发。
  - **在范围外**（不含边界）：当新读数低于下限或高于上限时触发。读数等于任一边界时不触发。

  对于每种模式，你可以输入以勒克斯为单位的固定值，或引用传感器实体、数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**照度变化**被称为 `illuminance.changed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: illuminance.changed
  target:
    entity_id: sensor.living_room_illuminance
  options:
    threshold:
      type: above
      value:
        number: 500
```

</details>

只要客厅照度传感器的读数变为高于 500 lx 的值，就会触发。若要在任何变化时触发（无论方向或数值），请使用 `type: any` 并省略 `value`。

若仅在新读数处于舒适的阅读范围内时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: illuminance.changed
  target:
    entity_id:
      - sensor.living_room_illuminance
      - sensor.office_illuminance
  options:
    threshold:
      type: between
      value_min:
        number: 300
      value_max:
        number: 750
```

</details>

只要任一照度传感器变化到阅读范围内的值（300 lx 至 750 lx），就会触发。

若要使用数字辅助元素作为动态阈值，无需编辑自动化即可调整：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: illuminance.changed
  target:
    entity_id: sensor.living_room_illuminance
  options:
    threshold:
      type: above
      value:
        entity: input_number.brightness_alert_threshold
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：一个映射，定义哪种类型的变化会触发触发器：

  - `type: any`：在任何照度变化时触发（无需其他键）。
  - `type: above`（不含边界）：设置一个最小值。当读数严格高于 `value` 时触发。读数等于 `value` 时不触发。`value` 需提供 `number` 键（以勒克斯为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置一个最大值。当读数严格低于 `value` 时触发。读数等于 `value` 时不触发。`value` 需提供 `number` 键（以勒克斯为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。当读数介于 `value_min` 和 `value_max` 之间时触发。读数等于任一边界时也会触发。`value_min` 和 `value_max` 各需提供 `number` 键（以勒克斯为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围外条件。当读数低于 `value_min` 或高于 `value_max` 时触发。读数等于任一边界时不触发。`value_min` 和 `value_max` 各需提供 `number` 键（以勒克斯为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 illuminance sensor。

- **实体**：一个特定的 illuminance sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 illuminance sensor。
- **区域**：某个房间或区域中的所有 illuminance sensor。
- **楼层**：某个楼层上的所有 illuminance sensor。
- **标签**：共享某个标签的所有 illuminance sensor。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 illuminance sensor。

### 触发器变量

当触发器响应时，`trigger` 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。

以下触发器专用变量可用：

- `trigger.entity_id`：使触发器响应的实体的实体 ID。
- `trigger.from_state`：该实体的上一个状态对象。
- `trigger.to_state`：该实体的新状态对象。
- `trigger.for`：表示触发条件被满足时长的 Timedelta 对象（如适用）。

例如，在动作中使用 `{{ trigger.to_state.name }}`，以便在通知中包含使触发器响应的实体的名称。

`trigger` 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。

## 良好实践

- 使用带有照度设备类别的传感器。
- 照度以勒克斯（lx）为单位。作为参考：明亮的办公室约为 500 lx，间接日光为数千 lx，直射阳光可超过 100,000 lx。
- 如果你使用实体作为阈值，其实体必须以 `lx` 为单位。如果单位不同或没有单位，触发器不会响应。
- 数字实体支持适用于阈值，而不适用于被检查的目标。数字实体必须使用照度设备类别。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，无论数值是上升还是下降，触发器都会响应。例如，设置**高于** 500 lx 时，从 800 lx 变化到 600 lx 也会使触发器响应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任意变化**可在每次变化时触发，无论方向或新值落在何处。
- 若仅在照度读数首次越过特定水平时响应，请改用[照度越过阈值](/home-assistant/triggers/illuminance.crossed_threshold/)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：露台过亮时关闭百叶窗

当露台照度传感器报告亮度突然增加时，关闭露台百叶窗，避免阳光直射家具。

- **触发器**：照度变化
  - **目标**：露台照度传感器
  - **阈值类型**：高于 30000 lx
- **动作**：关闭遮盖物
  - **目标**：cover.patio_blinds

<details>
<summary>阳光强烈时关闭露台窗帘的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Close patio blinds in bright sunlight"
  triggers:
    - trigger: illuminance.changed
      target:
        entity_id: sensor.patio_illuminance
      options:
        threshold:
          type: above
          value:
            number: 30000
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.patio_blinds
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



- [照度越过阈值](/home-assistant/triggers/illuminance.crossed_threshold/)：当一个或多个照度值越过阈值时触发。




- [检测到光照](/home-assistant/triggers/illuminance.detected/)：当一个或多个光照传感器开始检测到光照时触发。




- [光照解除](/home-assistant/triggers/illuminance.cleared/)：当一个或多个光照传感器停止检测到光照时触发。
