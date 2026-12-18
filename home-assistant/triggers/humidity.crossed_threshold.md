> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 相对湿度越过阈值

**相对湿度越过阈值**（Relative humidity crossed threshold）触发器会在湿度读数越过您定义的区域时触发。支持的场景包括：浴室传感器在淋浴后超过 70%、地下室传感器在干燥的冬季低于 30%、读数进入目标舒适范围，或读数脱离该范围。

使用**相对湿度越过阈值**可以在空气过于潮湿时自动开启通风、在敏感房间的条件偏离范围时提醒您，或协调响应特定湿度水平的设备。

当您针对多个实体时，触发器的**触发时机**（Trigger when）选项控制其何时触发。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 Relative humidity crossed threshold：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。

2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。

3. 在 **当** 部分，选择 **添加触发器**。

4. 选择你想要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择你的 humidity sensor 所在的区域（例如你的 bathroom or basement）。你也可以选择设备、特定实体或标签。

5. 在该目标显示的触发器中，选择 Relative humidity crossed threshold。

6. 在 **阈值类型** 下，配置读数必须进入才能让触发器触发的区间：
   - 选择 **高于** 或 **低于** 并输入一个值，当读数越过该数值时触发。
   - 选择 **在范围内** 并输入下限和上限，当读数从外部进入该范围时触发。
   - 选择 **在范围外** 并输入下限和上限，当读数离开该范围（越过任一边界）时触发。
   - 对于每个选项，你可以输入 a fixed percentage (0–100%)，也可以选择一个传感器实体或[数值辅助元素](/home-assistant/integrations/input_number/index.md)实体作为阈值。
     - 如果你还没有数值辅助元素，可以选择 **创建新的数值辅助元素** 来创建一个。

7. 在 **触发时机** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**，以控制目标为多个实体时触发器的行为。

8. 在 **至少持续** 下，设置读数必须超过阈值并保持多长时间，触发器才会触发。保持为零则立即触发。

9. 选择 **保存**。

### 界面中的选项

- **`阈值类型`**：控制哪些越阈情况会触发触发器：

  - **高于**（不含边界）：当读数越过并严格高于阈值时触发。读数等于阈值不会触发越阈。
  - **低于**（不含边界）：当读数越过并严格低于阈值时触发。读数等于阈值不会触发越阈。
  - **在范围内**（含边界）：当读数越过进入范围时触发。读数等于任一边界都被视为在范围内。
  - **在范围外**（不含边界）：当读数越过离开范围时触发。读数等于任一边界仍被视为在范围内。

  对于每种模式，你可以输入 a fixed percentage (0–100%)，或引用一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/index.md)实体。
- **`触发时机`**（可选）：当目标为多个实体时，控制触发器何时触发：

  - **每个**：任何目标实体越过阈值时都会触发。
  - **首个**：仅在首次越阈时触发。
  - **全部**：仅在所有目标实体都越过阈值后触发。

  这对应于 YAML 中的 `behavior` 字段。默认值为**每个**。
- **`持续至少`**：读数在越过阈值后必须保持多久，触发器才会触发。有助于避免因短暂波动而触发。例如，将其设置为 `0:05:00`，则仅在读数越过阈值并保持 5 分钟后才触发。默认值为 `0`（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

在 YAML 中，**相对湿度越过阈值**被称为 `humidity.crossed_threshold`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: humidity.crossed_threshold
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: between
      value_min:
        number: 40
      value_max:
        number: 60
```

</details>

只要卧室湿度传感器进入舒适范围（40% 到 60%），就会触发。

要在读数离开舒适范围（高于 60% 或低于 40%）时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: humidity.crossed_threshold
  target:
    entity_id:
      - sensor.bedroom_humidity
      - sensor.bathroom_humidity
  options:
    threshold:
      type: outside
      value_min:
        number: 40
      value_max:
        number: 60
    behavior: each
```

</details>

只要任一湿度传感器越过舒适范围之外，就会触发。

要使用数字辅助元素（number helper）作为动态阈值，无需编辑自动化即可调整：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: humidity.crossed_threshold
  target:
    label_id: humidity_sensors
  options:
    threshold:
      type: above
      value:
        entity: input_number.humidity_alert_threshold
    behavior: first
```

</details>

当带有 `humidity_sensors` 标签的第一个湿度传感器越过数字辅助元素中设置的阈值时触发。

### YAML 中的选项

- **`threshold`**（`map`，必需）：定义触发触发器所需跨越阈值的映射：

  - `type: above`（不含边界）：设置最小值。当读数跨越到严格高于 `value` 时触发。等于 `value` 的读数不会触发跨越。为 `value` 提供一个 `number` 键（用于 literal percentage 0–100）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（不含边界）：设置最大值。当读数跨越到严格低于 `value` 时触发。等于 `value` 的读数不会触发跨越。为 `value` 提供一个 `number` 键（用于 literal percentage 0–100）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（含边界）：定义一个范围。当读数跨越进入该范围时触发。等于任一边界的读数都在范围内。提供 `value_min` 和 `value_max`，各自带一个 `number` 键（用于 literal percentage 0–100）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（不含边界）：定义一个范围之外。当读数跨越离开该范围时触发。等于任一边界的读数仍被视为在范围内。提供 `value_min` 和 `value_max`，各自带一个 `number` 键（用于 literal percentage 0–100）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。

  例如:

  ```yaml
  threshold:
    type: above
    value:
      number: "70"
  ```
- **`behavior`**（`string`，可选，默认 `each`）：当目标为多个实体时，控制触发器何时触发：

  - `each`（默认）：每当任一目标实体跨越阈值时触发。
  - `first`：仅在第一次跨越阈值时触发。
  - `all`：仅在所有目标实体都跨越阈值后触发。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：读数必须超过阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示仅在读数超过阈值持续 5 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/index.md)。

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

### 多个目标时的行为

当你的目标包含多个实体（或选择了包含多个实体的区域、楼层或标签）时，**触发时机**选项控制触发器如何响应：

- **每个**（默认）：只要任意一个目标实体发生状态变化，触发器就会触发。例如，如果你监控客厅里的三个移动传感器，当有人经过传感器 1 时，自动化就会触发。片刻之后，当他们经过传感器 2 时，它会再次触发。每一个单独的事件都会被计入。
- **首个**：触发器只在目标组中的第一次状态变化时触发，然后会一直等待，直到所有目标实体都不再处于该状态后才会再次触发。例如，如果你监控同样的三个移动传感器，当第一个传感器检测到移动（有人进入了房间）时，自动化就会触发。之后另外两个传感器的触发会被忽略，因此每次"有人走进来"事件你只会收到一条通知，而不是三条。
- **全部**：触发器只在组中最后一个目标实体触发之后才会触发，也就是说，此时所有实体都已处于预期状态。例如，如果你监控客厅、卧室和走廊的灯，只有当这三个灯全部关闭时，自动化才会触发。这对于"只有当楼层上的所有灯都关闭后才启动扫地机器人"之类的场景非常有用，这样你就能确定房间里确实没有人了。

## 背景知识

- 使用气候（climate）实体、加湿器实体、天气实体，或带有湿度设备类别的传感器。
- 气候、加湿器和天气实体必须公开当前湿度（current humidity）属性。
- **高于**（Above）和**低于**（Below）仅在越过的那一刻触发。一旦读数高于阈值，触发器不会再次触发，直到读数回落到阈值以下并再次向上越过。
- **在范围内**（In range）（`between`）在读数从范围外移动到范围内时触发。**在范围外**（Outside range）（`outside`）在读数从范围内移动并越过任一边界时触发。
- 室内舒适的湿度范围通常为 40% 到 60%。使用带有这些边界的**在范围外**，在条件偏离舒适区域的瞬间触发。
- 如果您还想对两次越过之间的较小波动做出反应，请将此触发器与[相对湿度变化](/home-assistant/triggers/humidity.changed/index.md)搭配使用。
- 在后续条件中将此触发器与[相对湿度](/home-assistant/conditions/humidity.is_value/index.md)搭配使用，以再次确认最终状态。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：浴室过于潮湿时打开浴室风扇

淋浴后，浴室湿度可能迅速上升。此自动化在湿度超过 70% 的瞬间打开浴室风扇。

- **触发器**：相对湿度越过阈值
  - **目标**：浴室湿度传感器
  - **阈值类型**：高于 70%
  - **触发时机**：每个
- **动作**：打开风扇
  - **目标**：fan.bathroom

<details>
<summary>浴室湿度通风的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Ventilate bathroom on high humidity"
  triggers:
    - trigger: humidity.crossed_threshold
      target:
        entity_id: sensor.bathroom_humidity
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

### 自动化：地下室湿度超出范围时发出警报

通过在传感器越过可能表明存在潮湿问题的水平时发送通知，让地下室保持健康的湿度水平。

- **触发器**：相对湿度越过阈值
  - **目标**：地下室湿度传感器
  - **阈值类型**：高于 60%
  - **触发时机**：每个
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>地下室湿度告警的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert on basement humidity"
  triggers:
    - trigger: humidity.crossed_threshold
      target:
        area_id: basement
      options:
        threshold:
          type: above
          value:
            number: 60
        behavior: each
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Basement humidity crossed 60%."
```

</details>

</details>

### 自动化：根据可调节的舒适度水平触发加湿器

当湿度低于您的个人舒适阈值时触发加湿器。使用数字辅助元素作为阈值，这样您可以通过界面轻松调整，而无需编辑自动化。

- **触发器**：相对湿度越过阈值
  - **目标**：卧室湿度传感器
  - **阈值类型**：低于（实体：舒适湿度阈值）
- **动作**：打开开关
  - **目标**：switch.bedroom_humidifier

<details>
<summary>使用数值辅助实体作为阈值的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on humidifier when crossing below comfort threshold"
  triggers:
    - trigger: humidity.crossed_threshold
      target:
        entity_id: sensor.bedroom_humidity
      options:
        threshold:
          type: below
          value:
            entity: input_number.comfort_humidity_threshold
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.bedroom_humidifier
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

- [相对湿度变化](/home-assistant/triggers/humidity.changed/index.md)：当一个或多个相对湿度值发生变化时触发。
