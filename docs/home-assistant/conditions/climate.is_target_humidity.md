---
title: 恒温器目标湿度
condition: climate.is_target_humidity
domain: climate
description: 测试一个或多个恒温器的目标湿度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - climate.is_on
  - climate.is_cooling
  - climate.is_heating
  - climate.is_drying
  - climate.is_hvac_mode
  - climate.is_target_temperature
search: false
---

# 恒温器目标湿度

当恒温器 实体 的目标湿度设置满足你定义的阈值时，**恒温器目标湿度**条件将通过。目标湿度是你在设备上配置的设定值，而不是当前实际湿度读数。例如，你可以在自动化中使用此条件，仅当恒温器的湿度设定值高于 60% 时才打开除湿机。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**恒温器目标湿度**：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择你要检查的内容。在**按目标**下（参见[目标](#targets)），选择恒温器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**恒温器目标湿度**。
6. 在**阈值类型**下，设置比较方向（**高于**、**低于**、**在范围内**或**在范围外**）以及阈值。
   - 选择**数字**以输入 0 到 100 之间的固定湿度百分比，或选择**实体**以使用湿度传感器或输入数字作为阈值。
7. 在**条件通过如果**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制当目标为多个恒温器时检查的行为方式。
8. 在**至少持续**下，设置恒温器在条件通过前必须保持在阈值的时间。将其保留为零可立即通过。
9. 选择**保存**。

### 界面中的选项

- **`阈值类型`**：控制目标湿度如何比较以及阈值来自何处。**高于**和**低于**为排他性：设定值等于阈值时不会通过。**在范围内**包含两个边界：设定值等于任一边界时通过。**在范围外**排除两个边界：设定值等于任一边界时不会通过。选择**数字**以输入 0 到 100 之间的固定百分比，或选择**实体**以使用湿度传感器或输入数字作为阈值。
- **`条件通过如果`**：当目标为多个恒温器时，控制结果如何组合。选择**任意**以在至少一个目标恒温器满足阈值时通过，或选择**全部**以仅在所有目标恒温器都满足时通过。默认值为**任意**。
- **`至少持续`**：恒温器在条件通过前必须连续满足阈值多长时间。默认值为零（立即通过）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，**恒温器目标湿度**称为 `climate.is_target_humidity`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on dehumidifier when thermostat humidity setpoint is high"
  triggers:
    - trigger: state
      entity_id: climate.bedroom
      attribute: humidity
  conditions:
    - condition: climate.is_target_humidity
      target:
        entity_id: climate.bedroom
      options:
        threshold:
          type: above
          value:
            number: 55
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dehumidifier
```

</details>

当卧室恒温器的目标湿度设置为高于 55% 时，此条件通过。

### YAML 中的选项

- **`threshold`**（`map`，必需）：要用于检查目标湿度的阈值。使用 `type` 设置比较方向：

  - `type: above`（排他）：设置最小值。设定值必须严格高于阈值才能通过。提供一个带有 `number` 键（0–100）或 `entity` 键的 `value`。
  - `type: below`（排他）：设置最大值。设定值必须严格低于阈值才能通过。提供一个带有 `number` 键（0–100）或 `entity` 键的 `value`。
  - `type: between`（包含）：定义一个范围。设定值必须位于两个边界之间，或等于其中一个边界，才能通过。提供 `value_min` 和 `value_max`，每个都带有 `number` 键或 `entity` 键。
  - `type: outside`（排他）：定义范围外。设定值必须超出任一边界才能通过。提供 `value_min` 和 `value_max`，每个都带有 `number` 键或 `entity` 键。

  对于 `number` 键，使用百分比值（0–100）。对于 `entity` 键，使用 `input_number`、`number` 或 `sensor` 实体。该实体必须使用 `%` 作为其单位。如果使用不同单位或没有单位，条件不会通过。
- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个恒温器时，控制结果如何组合。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：恒温器在条件通过前必须连续满足阈值多长时间。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 climate 实体。

- **实体**：一个特定的 climate 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 climate 实体。
- **区域**：某个房间或区域中的每个 climate 实体。
- **楼层**：某个楼层上的每个 climate 实体。
- **标签**：共享某个标签的每个 climate 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 climate 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 目标恒温器必须支持目标湿度，并向 Home Assistant 公开目标湿度属性。
- 此条件检查恒温器的_目标湿度_设定值，而不是房间内实际测量的湿度。要对测量湿度做出反应，请改用[相对湿度](/home-assistant/conditions/humidity.is_value/)条件。

- 处于 `unavailable` 或 `unknown` 状态的 Thermostats 会被跳过。使用 **Any** 时，只要其他目标 thermostats 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 thermostats 都匹配，条件才通过。如果所有目标 thermostats 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 目标湿度以百分比表示。有效范围取决于设备，但通常在 30% 到 70% 之间。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当湿度设定值较高时打开除湿机

当卧室恒温器的目标湿度设置为高于 60% 时，打开独立的除湿机以帮助达到目标。此自动化会在恒温器的湿度设定值发生变化时触发。

- **触发器**：状态变化，针对卧室恒温器的 `humidity` 属性
- **条件**：恒温器目标湿度
  - **目标**：卧室恒温器
  - **阈值类型**：高于 `60` %
- **动作**：打开开关
  - **目标**：除湿机

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Dehumidifier assist"
  triggers:
    - trigger: state
      entity_id: climate.bedroom
      attribute: humidity
  conditions:
    - condition: climate.is_target_humidity
      target:
        entity_id: climate.bedroom
      options:
        threshold:
          type: above
          value:
            number: 60
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dehumidifier
```

</details>
