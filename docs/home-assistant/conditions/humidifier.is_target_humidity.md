---
title: 加湿器目标湿度
condition: humidifier.is_target_humidity
domain: humidifier
description: 测试一个或多个加湿器的目标湿度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - humidifier.is_on
  - humidifier.is_humidifying
  - humidifier.is_drying
search: false
---

# 加湿器目标湿度

当加湿器实体的目标湿度设置满足你定义的阈值时，**加湿器目标湿度**条件通过。目标湿度是你在设备上配置的设定值，而不是其传感器读取的实际当前湿度。例如，你可以使用它在加湿器设置为 70% 或更高时打开通风扇。

当你定位多个加湿器时，条件的**满足以下条件时通过**选项控制检查如何合并结果。你可以要求任何被定位的加湿器满足阈值，或要求所有加湿器都满足。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**加湿器目标湿度**：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分中，选择**添加条件**。
4. 选择你要检查的内容。在**按目标**下（参见[目标](#targets)），选择你的加湿器所在的区域（如你的卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**加湿器目标湿度**。
6. 在**阈值类型**下，设置比较方向（**高于**、**低于**、**在范围内**或**在范围外**）和阈值。
   - 选择**数字**输入 0 到 100 之间的固定湿度百分比，或选择**实体**使用湿度传感器或输入数字作为阈值。
7. 在**满足以下条件时通过**下（参见[行为](#behavior-with-multiple-targets)），选择**任何**或**全部**来控制当定位多个加湿器时检查的行为方式。
8. 在**至少持续**下，设置加湿器必须保持在阈值多长时间后条件才通过。将其保留为零以立即通过。
9. 选择**保存**。

### UI 中的选项

- **`Threshold type`**：控制目标湿度如何比较以及阈值来自何处。**高于**和**低于**是排他的：目标湿度等于阈值时不通过。**在范围内**包含两个边界：目标湿度等于任一边界时通过。**在范围外**排除两个边界：目标湿度等于任一边界时不通过。选择**数字**输入 0 到 100 之间的固定百分比，或选择**实体**使用湿度传感器或输入数字作为阈值。
- **`Condition passes if`**：当定位多个加湿器时，控制结果如何合并。选择**任何**以在至少一个被定位的加湿器满足阈值时通过，或选择**全部**以仅当所有被定位的加湿器都满足时才通过。默认为**任何**。
- **`For at least`**：加湿器必须连续满足阈值多长时间后条件才通过。默认为 `0`（立即通过）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，**加湿器目标湿度**被称为 `humidifier.is_target_humidity`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: humidifier.is_target_humidity
  target:
    entity_id: humidifier.bedroom
  options:
    threshold:
      type: above
      value:
        number: 50
```

</details>

当卧室加湿器的目标湿度设置为高于 50% 时，此条件通过。

### YAML 中的选项

- **`threshold`**（`map`，必需）：用于检查目标湿度的阈值：

  - `type: above`（排他）：设置最小值。目标湿度必须严格高于 `value` 才能通过。
  - `type: below`（排他）：设置最大值。目标湿度必须严格低于 `value` 才能通过。
  - `type: between`（包含）：定义范围。目标湿度必须介于 `value_min` 和 `value_max` 之间，或等于其中之一，才能通过。
  - `type: outside`（排他）：定义范围外。目标湿度必须低于 `value_min` 或高于 `value_max` 才能通过。

  对于每个值，使用带有 0 到 100 百分比的 `number` 键，或使用带有以 `%` 报告其值的 `input_number`、`number` 或 `sensor` 实体的 `entity` 键。
- **`behavior`**（`string`，可选，默认 `any`）：当定位多个加湿器时，控制结果如何合并。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：加湿器必须连续满足阈值多长时间后条件才通过。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 humidifier 实体。

- **实体**：一个特定的 humidifier 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 humidifier 实体。
- **区域**：某个房间或区域中的每个 humidifier 实体。
- **楼层**：某个楼层上的每个 humidifier 实体。
- **标签**：共享某个标签的每个 humidifier 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 humidifier 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 此条件检查加湿器的_目标湿度_设定值，而不是房间中实际测量的湿度。要对测量的湿度做出反应，请改用基于传感器的数值条件。

- 处于 `unavailable` 或 `unknown` 状态的 Humidifiers 会被跳过。使用 **Any** 时，只要其他目标 humidifiers 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 humidifiers 都匹配，条件才通过。如果所有目标 humidifiers 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 目标湿度以百分比表示。有效范围取决于设备，但通常在 20% 到 90% 之间。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当加湿器设置较高时打开通风扇

当卧室加湿器的目标湿度设置为高于 70% 时，打开通风扇以降低冷凝风险。这样在加湿器以高设置运行时保持空气流通。

- **触发器**：状态变化，针对卧室加湿器的 `humidity` 属性
- **条件**：加湿器目标湿度（高于 70%）
  - **目标**：卧室加湿器
  - **满足以下条件时通过**：任何
- **动作**：打开开关
  - **目标**：通风扇

<details>
<summary>当目标较高时打开通风扇的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Ventilation fan on when humidifier target is high"
  triggers:
    - trigger: state
      entity_id: humidifier.bedroom
      attribute: humidity
  conditions:
    - condition: humidifier.is_target_humidity
      target:
        entity_id: humidifier.bedroom
      options:
        threshold:
          type: above
          value:
            number: 70
        behavior: any
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.ventilation_fan
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::










## 相关条件

探索相关条件：



- [加湿器已开启](/home-assistant/conditions/humidifier.is_on/)：测试一个或多个加湿器是否已开启。




- [加湿器正在加湿](/home-assistant/conditions/humidifier.is_humidifying/)：测试一个或多个加湿器是否正在加湿。




- [加湿器正在干燥](/home-assistant/conditions/humidifier.is_drying/)：测试一个或多个加湿器是否正在干燥。
