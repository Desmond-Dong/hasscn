---
title: 氡浓度超过阈值
trigger: air_quality.radon_crossed_threshold
domain: air_quality
description: 当一个或多个氡浓度超过阈值时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - air_quality.radon_changed
search: false
---

# 氡浓度超过阈值

**氡浓度超过阈值**（Radon level crossed threshold）触发器会在一个或多个空气质量传感器的氡读数进入您定义的区域时触发：高于某个数值、低于某个数值、进入某个范围或离开某个范围。氡是一种天然存在的放射性气体，从土壤中升起，并通过地板和墙壁的裂缝与缝隙渗入建筑物。它无色无味，会积聚在地下室和一楼房间中，长期暴露于高浓度氡会增加患肺癌的风险。由于氡浓度会随通风、天气和季节而波动，实时传感器可以让您的家在浓度刚达到令人担忧的水平时就做出响应，而不必等待定期检测。

想象一下，当氡浓度超过您设定的限值时，地下室的风扇自动启动，并在浓度恢复正常后收到通知。氡传感器以贝克勒尔每立方米（Bq/m³）或皮居里每升（pCi/L）为单位报告读数。您可以用任一单位设置阈值，Home Assistant 会自动在两者之间进行换算。

当您指定多个实体（entity）时，触发器的 **Trigger when** 选项控制其何时触发。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 Radon level crossed threshold：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择你想要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择你的 radon sensor 所在的区域（例如你的 basement or bedroom）。你也可以选择设备、特定实体或标签。
5. 在该目标显示的触发器中，选择 Radon level crossed threshold。
6. 在 **阈值类型** 下，配置读数必须进入才能让触发器触发的区间：
   - 选择 **高于** 或 **低于** 并输入一个值，当读数越过该数值时触发。
   - 选择 **在范围内** 并输入下限和上限，当读数从外部进入该范围时触发。
   - 选择 **在范围外** 并输入下限和上限，当读数离开该范围（越过任一边界）时触发。
   - 对于每个选项，你可以输入 a fixed radon concentration，也可以选择一个传感器实体或[数值辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果你还没有数值辅助元素，可以选择 **创建新的数值辅助元素** 来创建一个。

7. 在 **单位** 下，选择用于阈值比较的 radon unit(Bq/m³ or pCi/L)。

8. 在 **触发时机** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**，以控制目标为多个实体时触发器的行为。
9. 在 **至少持续** 下，设置读数必须超过阈值并保持多长时间，触发器才会触发。保持为零则立即触发。
10. 选择 **保存**。

### 界面中的选项

- **`阈值类型`**：控制哪些越阈情况会触发触发器：

  - **高于**（不含边界）：当读数越过并严格高于阈值时触发。读数等于阈值不会触发越阈。
  - **低于**（不含边界）：当读数越过并严格低于阈值时触发。读数等于阈值不会触发越阈。
  - **在范围内**（含边界）：当读数越过进入范围时触发。读数等于任一边界都被视为在范围内。
  - **在范围外**（不含边界）：当读数越过离开范围时触发。读数等于任一边界仍被视为在范围内。

  对于每种模式，你可以输入 a fixed radon concentration，或引用一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
- **`单位`**：用于阈值比较的 radon unit。接受 `Bq/m³` or `pCi/L`。使用数值阈值时必填（使用实体引用时无需填写）。 默认值为 `Bq/m³`。
- **`触发时机`**（可选）：当目标为多个实体时，控制触发器何时触发：

  - **每个**：任何目标实体越过阈值时都会触发。
  - **首个**：仅在首次越阈时触发。
  - **全部**：仅在所有目标实体都越过阈值后触发。

  这对应于 YAML 中的 `behavior` 字段。默认值为**每个**。
- **`持续至少`**：读数在越过阈值后必须保持多久，触发器才会触发。有助于避免因短暂波动而触发。例如，将其设置为 `0:05:00`，则仅在读数越过阈值并保持 5 分钟后才触发。默认值为 `0`（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `air_quality.radon_crossed_threshold`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: air_quality.radon_crossed_threshold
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

当地下室氡传感器的读数从 100 Bq/m³ 或以下跨越到 100 Bq/m³ 以上时，此触发器会在那一刻触发。在读数回落到 100 Bq/m³ 或以下并再次升过该值之前，它不会再次触发。

若要在读数回落到某个数值以下时触发，并将阈值以 pCi/L 设置：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: air_quality.radon_crossed_threshold
  target:
    entity_id: sensor.basement_radon
  options:
    threshold:
      type: below
      value:
        number: 2
        unit_of_measurement: "pCi/L"
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：定义触发触发器所需跨越阈值的映射：

  - `type: above`（不含边界）：设置最小值。当读数跨越到严格高于 `value` 时触发。等于 `value` 的读数不会触发跨越。为 `value` 提供一个 `number` 键（用于 literal radon concentration）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置最大值。当读数跨越到严格低于 `value` 时触发。等于 `value` 的读数不会触发跨越。为 `value` 提供一个 `number` 键（用于 literal radon concentration）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。当读数跨越进入该范围时触发。等于任一边界的读数都在范围内。提供 `value_min` 和 `value_max`，各自带一个 `number` 键（用于 literal radon concentration）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围之外。当读数跨越离开该范围时触发。等于任一边界的读数仍被视为在范围内。提供 `value_min` 和 `value_max`，各自带一个 `number` 键（用于 literal radon concentration）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。

  使用 `number` 键时，还必须包含 `unit_of_measurement` 来指定 radon unit(`Bq/m³` or `pCi/L`)。使用 `entity` 键时，单位取自实体本身，因此实体必须以 `Bq/m³` or `pCi/L` 报告其单位。

  例如:

  ```yaml
  threshold:
    type: between
    value_min:
      number: "50"
      unit_of_measurement: "Bq/m³"
    value_max:
      entity: "input_number.radon_upper_limit"
  ```

  `sensor` 或 `number` 实体的当前值会被用作阈值，从而可以动态比较两个读数。
- **`behavior`**（`string`，可选，默认 `each`）：当目标为多个实体时，控制触发器何时触发：

  - `each`（默认）：每当任一目标实体跨越阈值时触发。
  - `first`：仅在第一次跨越阈值时触发。
  - `all`：仅在所有目标实体都跨越阈值后触发。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：读数必须超过阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示仅在读数超过阈值持续 5 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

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

### 多个目标时的行为

当你的目标包含多个实体（或选择了包含多个实体的区域、楼层或标签）时，**触发时机**选项控制触发器如何响应：

- **每个**（默认）：只要任意一个目标实体发生状态变化，触发器就会触发。例如，如果你监控客厅里的三个移动传感器，当有人经过传感器 1 时，自动化就会触发。片刻之后，当他们经过传感器 2 时，它会再次触发。每一个单独的事件都会被计入。
- **首个**：触发器只在目标组中的第一次状态变化时触发，然后会一直等待，直到所有目标实体都不再处于该状态后才会再次触发。例如，如果你监控同样的三个移动传感器，当第一个传感器检测到移动（有人进入了房间）时，自动化就会触发。之后另外两个传感器的触发会被忽略，因此每次"有人走进来"事件你只会收到一条通知，而不是三条。
- **全部**：触发器只在组中最后一个目标实体触发之后才会触发，也就是说，此时所有实体都已处于预期状态。例如，如果你监控客厅、卧室和走廊的灯，只有当这三个灯全部关闭时，自动化才会触发。这对于"只有当楼层上的所有灯都关闭后才启动扫地机器人"之类的场景非常有用，这样你就能确定房间里确实没有人了。

## 良好须知

- 使用具有氡设备类（device class）的传感器作为目标。
- 如果您使用实体作为阈值，它必须以 `Bq/m³` 或 `pCi/L` 作为其测量单位。没有这些单位之一的用户创建的数字（number）辅助元素辅助元素无法用作阈值，触发器也不会触发。
- 氡传感器以 `Bq/m³` 或 `pCi/L` 报告读数。您可以用任一单位设置阈值，Home Assistant 会在比较之前将传感器读数和阈值换算为同一单位，因此以 pCi/L 报告的传感器可以与以 Bq/m³ 设置的阈值配合使用，反之亦然。1 pCi/L 等于 37 Bq/m³。
- **Above** 和 **Below** 仅在跨越的那一刻触发。一旦读数高于阈值，在读数回落到阈值以下并再次升过之前，触发器不会再次触发。
- **In range**（`between`）在读数从范围外移动到范围内时触发。**Outside range**（`outside`）在读数从范围内移动越过任一边界时触发。
- 氡浓度每小时都在波动，因此单次读数可能会短暂越过阈值而没有持续变化。使用 **For at least** 可以只在读数持续超过阈值一段时间后才触发。
- 触发器仅在传感器从已知的有效状态转换时触发。如果传感器从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 各国对室内氡的指导标准不同。通常引用的参考水平在 100 Bq/m³ 到 300 Bq/m³ 之间，而 4 pCi/L（约 150 Bq/m³）是广泛使用的行动水平。长期平均值比任何单次读数更重要，因此在决定采取治理措施之前，请查阅适用于您所在地区的指导标准。
- 如果您还想对两次跨越之间的较小波动做出反应，可以将此触发器与[氡浓度变化](/home-assistant/triggers/air_quality.radon_changed/)配合使用。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当氡浓度超过 100 Bq/m³ 时启动地下室通风

氡会在封闭的低处房间中积聚。此自动化在氡读数超过 100 Bq/m³ 的那一刻打开地下室通风风扇，让新鲜空气在浓度进一步攀升之前开始流动。

- **触发器**：氡浓度超过阈值
  - **目标**：地下室氡传感器
  - **阈值类型**：Above（100 Bq/m³）
- **动作**：打开风扇

<details>
<summary>氡气偏高时启动通风的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Ventilate basement on high radon"
  triggers:
    - trigger: air_quality.radon_crossed_threshold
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

### 自动化：当任何房间持续一小时高于 4 pCi/L 时收到警报

氡读数可能会短暂飙升然后回落。此自动化监控家中所有氡传感器，只有当读数持续高于 4 pCi/L 整整一小时后才发送通知，因此您只会收到持续偏高水平的警报，而不是瞬间的波动。阈值以 pCi/L 设置，Home Assistant 会自动换算以 Bq/m³ 报告的传感器读数。

- **触发器**：氡浓度超过阈值
  - **目标**：所有氡传感器（按标签）
  - **阈值类型**：Above（4 pCi/L）
  - **For at least**：01:00:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>氡气持续告警的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert on sustained radon above 4 pCi/L"
  triggers:
    - trigger: air_quality.radon_crossed_threshold
      target:
        label_id: radon_sensors
      options:
        threshold:
          type: above
          value:
            number: 4
            unit_of_measurement: "pCi/L"
        for: "01:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Radon level elevated"
        message: >
          {{ trigger.to_state.name }} has been above 4 pCi/L
          for the past hour. Consider improving ventilation
          and checking the long-term average.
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



- [氡浓度变化](/home-assistant/triggers/air_quality.radon_changed/)：当一个或多个氡浓度发生变化时触发。
