> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 相对湿度

当湿度读数达到您定义的阈值时，**相对湿度**条件通过。您可以检查湿度是高于、低于还是在特定范围内。该条件适用于湿度传感器、气候设备、加湿器和天气实体。使用它可以让自动化仅在卧室感觉太潮湿时运行，或者仅在空气干燥到需要关注时运行。

当您针对多个实体时，条件的**条件通过条件**（Condition passes if）选项控制检查结果的组合方式。您可以要求任意一个目标实体达到阈值，也可以要求所有实体都达到阈值。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 Relative humidity：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。

2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。

3. 在 **并且如果** 部分，选择 **添加条件**。

4. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择您的 humidity sensor 所在的区域（例如您的 bedroom or bathroom）。您也可以选择设备、特定实体或标签。

5. 在为该目标显示的条件中，选择 Relative humidity。

6. 在 **阈值类型** 下，设置条件所比较的级别：
   1. 选择读数必须 **高于**、**低于**、**在范围内** 还是 **在范围外** 阈值。
   2. 选择 **数字** 或 **实体**：
      - **数字**：输入 a fixed percentage directly, for example `65` for 65%。对于 **在范围内** 或 **在范围外**，需同时输入下限和上限。
      - **实体**：使用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/index.md)实体作为阈值：
        - 数字辅助元素：您无需编辑自动化即可调整阈值。传感器读数会与数字辅助元素的当前值进行比较。
        - 传感器：其当前读数即为阈值，并随传感器变化自动更新。
        - 对于 **在范围内** 或 **在范围外**，您需要两个实体：一个用于下限，一个用于上限（例如两个独立的数字辅助元素）。
        - 如果您没有数字辅助元素，可以通过选择 **创建新的数字辅助元素** 来创建一个。

7. 在 **条件满足条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。

8. 选择 **保存**。

### 用户界面中的选项

- **`阈值类型`**：实体读数与之比较的阈值。**高于**和**低于**是互斥的：读数等于阈值时不通过。**在范围内**包含两个边界：读数等于任一边界即通过。**在范围外**排除两个边界：读数等于任一边界时不通过。选择**数字**以输入 a fixed percentage (0–100)，或选择**实体**以使用传感器或数字辅助元素作为动态阈值。
- **`条件通过条件`**：当目标为多个实体时，控制结果的组合方式：

  - **任意**：只要至少一个目标实体满足阈值，条件即通过（默认）。
  - **全部**：只有所有目标实体都满足阈值时，条件才通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `humidity.is_value`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: humidity.is_value
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: above
      value:
        number: 60
    behavior: any
```

</details>

当卧室湿度传感器读数高于 60% 时通过。

要检查湿度是否保持在某个水平以下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: humidity.is_value
  target:
    area_id: basement
  options:
    threshold:
      type: below
      value:
        number: 40
    behavior: all
```

</details>

当地下室区域的所有湿度传感器读数都低于 40% 时通过。

要检查湿度是否保持在舒适范围内：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: humidity.is_value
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
    behavior: any
```

</details>

当至少一个湿度传感器读数在 40% 到 60% 之间时通过。

要检查湿度是否在某个范围之外：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: humidity.is_value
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

当卧室湿度传感器读数低于 40% 或高于 60% 时通过。

要使用数字辅助元素（number helper）作为动态阈值，无需编辑自动化即可调整：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: humidity.is_value
  target:
    entity_id: sensor.bedroom_humidity
  options:
    threshold:
      type: above
      value:
        entity: input_number.humidity_alert_threshold
    behavior: any
```

</details>

当卧室湿度传感器读数高于数字辅助元素的值时通过。

### YAML 中的选项

- **`threshold`**（`map`，必需）：实体读数与之比较的阈值：

  - `type: above`（不含边界）：设置一个最小值。读数必须严格高于阈值才能通过。 为 `value` 提供 `number` 键(0–100)或 `entity` 键。
  - `type: below`（不含边界）：设置一个最大值。读数必须严格低于阈值才能通过。 为 `value` 提供 `number` 键(0–100)或 `entity` 键。
  - `type: between`（含边界）：定义一个范围。读数必须介于两个边界之间，或等于其中之一，才能通过。 为 `value_min` 和 `value_max` 各提供 `number` 键或 `entity` 键。
  - `type: outside`（不含边界）：定义一个范围之外的条件。读数必须超出任一边界才能通过。 为 `value_min` 和 `value_max` 各提供 `number` 键或 `entity` 键。

  对于 `number` 键，请使用 a percentage value (0–100)。对于 `entity` 键，请使用 `input_number`、`number` 或 `sensor` 实体。 该实体必须使用 `%` 作为其单位。如果它使用其他单位，或没有单位，则条件不通过。
- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个实体时，控制结果的组合方式：

  - `any`：只要至少一个目标实体达到阈值，条件即通过。
  - `all`：只有当所有目标实体都达到阈值时，条件才通过。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 humidity sensor, thermostat, humidifier, or weather entity。

- **实体**：一个特定的 humidity sensor, thermostat, humidifier, or weather entity，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 humidity sensor, thermostat, humidifier, or weather entity。
- **区域**：某个房间或区域中的每个 humidity sensor, thermostat, humidifier, or weather entity。
- **楼层**：某个楼层上的每个 humidity sensor, thermostat, humidifier, or weather entity。
- **标签**：共享某个标签的每个 humidity sensor, thermostat, humidifier, or weather entity。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 humidity sensor, thermostat, humidifier, or weather entity。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 了解更多

- 目标必须是湿度传感器，或提供当前湿度读数的气候、加湿器或天气实体。

- 处于 `unavailable` 或 `unknown` 状态的 Entities 会被跳过。使用 **Any** 时，只要其他目标 entities 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 entities 都匹配，条件才通过。如果所有目标 entities 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 湿度以百分比表示。室内舒适度一般在 40% 到 60% 之间。低于 30% 通常会感觉干燥，并可能刺激呼吸道。高于 65% 可能滋生霉菌和尘螨。

- 此条件检查实体的_当前_湿度读数，而不是其目标设定值。要检查加湿器的目标设定值，请使用[加湿器目标湿度](/home-assistant/conditions/humidifier.is_target_humidity/index.md)条件。

- 当您使用传感器作为动态阈值时，其值在条件运行时读取。阈值不会被持续跟踪；它会在自动化每次触发时重新评估。

## 亲自尝试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：房间太潮湿时运行除湿机

当卧室湿度传感器读数高于 65% 时，打开除湿机，使湿度恢复到舒适范围。该条件可防止在空气已经足够干燥时运行除湿机。

- **触发器**：时间模式：每 15 分钟
- **条件**：相对湿度（高于 65%）
  - **目标**：卧室湿度传感器
  - **条件通过条件**：任意
- **动作**：打开开关
  - **目标**：switch.bedroom_dehumidifier

<details>
<summary>湿度高时运行除湿机的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Run dehumidifier when bedroom is too damp"
  triggers:
    - trigger: time_pattern
      minutes: "/15"
  conditions:
    - condition: humidity.is_value
      target:
        entity_id:
          - sensor.bedroom_humidity
          - sensor.closet_humidity
      options:
        threshold:
          type: above
          value:
            number: 65
        behavior: any
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.bedroom_dehumidifier
```

</details>

</details>

### 自动化：空气太干燥时发送警报

在午夜检查客厅湿度。如果已降至 30% 以下，发送通知，以便您在睡觉前打开加湿器。

- **触发器**：时间：00:00
- **条件**：相对湿度（低于 30%）
  - **目标**：客厅湿度传感器
  - **条件通过条件**：任意
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>低湿度警报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert when living room air is too dry"
  triggers:
    - trigger: time
      at: "00:00:00"
  conditions:
    - condition: humidity.is_value
      target:
        area_id: living_room
      options:
        threshold:
          type: below
          value:
            number: 30
        behavior: all
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The living room humidity is below 30%.
          Consider switching on the humidifier.
```

</details>

</details>

### 自动化：根据舒适范围调整加湿器

每 15 分钟检查一次卧室湿度是否超出您的个人舒适范围。使用数字辅助元素设置范围，这样您可以通过用户界面轻松调整，而无需编辑自动化。

- **触发器**：时间模式：每 15 分钟
- **条件**：相对湿度（范围之外，使用数字辅助元素）
  - **目标**：卧室湿度传感器
  - **条件通过条件**：任意
- **动作**：打开开关
  - **目标**：switch.bedroom_humidifier

<details>
<summary>使用数值辅助实体作为阈值的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on humidifier when outside comfort range"
  triggers:
    - trigger: time_pattern
      minutes: "/15"
  conditions:
    - condition: humidity.is_value
      target:
        entity_id: sensor.bedroom_humidity
      options:
        threshold:
          type: outside
          value_min:
            entity: input_number.comfort_humidity_min
          value_max:
            entity: input_number.comfort_humidity_max
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.bedroom_humidifier
```

</details>

</details>

### 自动化：室内湿度超过室外湿度时运行通风扇

每 15 分钟检查一次客厅是否比室外空气更潮湿。如果是，打开通风，让更干燥的空气进入。室外湿度传感器作为实时阈值，因此条件始终比较两个当前读数。

- **触发器**：时间模式：每 15 分钟
- **条件**：相对湿度（高于，实体：室外湿度传感器）
  - **目标**：客厅湿度传感器
  - **条件通过条件**：任意
- **动作**：打开开关
  - **目标**：switch.ventilation_fan

<details>
<summary>室内外湿度对比的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Ventilate when indoor humidity exceeds outdoor"
  triggers:
    - trigger: time_pattern
      minutes: "/15"
  conditions:
    - condition: humidity.is_value
      target:
        entity_id: sensor.living_room_humidity
      options:
        threshold:
          type: above
          value:
            entity: sensor.outdoor_humidity
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.ventilation_fan
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::
