> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 功率值

当功率读数满足您定义的阈值时，**功率值**条件通过。您可以检查当前读数是高于、低于、在范围内还是在范围外。

当您希望自动化仅当前负载合适时才继续执行时，请使用**功率值**，例如等待电器空闲，或在家用电量已经很高时避免另一个高负载操作。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**功率值**：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择您的功率传感器所在的区域。您也可以选择设备、特定实体或标签。
5. 在该目标显示的条件中，选择**功率值**。
6. 在**阈值类型**下，设置条件所检查的功率值：
   1. 选择读数必须**高于**、**低于**、**在范围内**还是**在范围外**阈值。
   2. 选择**数字**或**实体**：
      - **数字**：输入固定的功率值。对于**在范围内**或**在范围外**，请输入下限和上限。
      - **实体**：使用传感器实体或用户创建的[数字辅助元素](/home-assistant/integrations/input_number/index.md)作为阈值。
7. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标传感器的行为方式。默认为**任意**。
8. 在**至少持续**下，设置读数必须满足阈值多长时间后条件才通过。保持为零则立即通过。
9. 选择**保存**。

### UI 中的选项

- **`Threshold type`**：条件通过时实体必须满足的功率值。

  - **高于**和**低于**是排他的。等于阈值的读数不会通过。
  - **在范围内**包含两个边界。
  - **在范围外**排除两个边界。等于任一边界的读数不会通过。

  选择**数字**以输入固定的功率值，或选择**实体**以使用传感器或用户创建的[数字辅助元素](/home-assistant/integrations/input_number/index.md)作为动态阈值。
- **`Condition passes if`**：当目标为多个实体时，控制结果的组合方式：

  - **任意**：如果至少一个目标实体满足阈值，条件即通过（默认）。
  - **全部**：只有当所有目标实体都满足阈值时，条件才通过。
- **`For at least`**：读数必须满足阈值多长时间后条件才通过。默认为 `0`（立即通过）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件称为 `power.is_value`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: power.is_value
  target:
    entity_id: sensor.main_power
  options:
    threshold:
      type: below
      value:
        number: 2500
        unit_of_measurement: "W"
```

</details>

当主功率读数低于 2500 W 时，此条件通过。

要检查多个传感器是否都在正常工作范围内：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: power.is_value
  target:
    entity_id:
      - sensor.circuit_1_power
      - sensor.circuit_2_power
  options:
    threshold:
      type: between
      value_min:
        number: 100
        unit_of_measurement: "W"
      value_max:
        number: 1500
        unit_of_measurement: "W"
    behavior: all
```

</details>

当两个回路的功率读数都在 100 W 到 1500 W 之间时，此条件通过。

要使用用户创建的 辅助元素 作为动态阈值，无需编辑自动化即可调整：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: power.is_value
  target:
    entity_id: sensor.ev_charger_power
  options:
    threshold:
      type: below
      value:
        entity: input_number.max_charger_power
```

</details>

### YAML 中的选项

- **`threshold`**（`map`，必需）：条件通过时实体必须满足的功率值：

  - `type: above`（排他）：设置最小值。读数必须严格高于阈值才能通过。`value` 需提供 `number` 和 `unit_of_measurement`（用于字面功率值）或 `entity` 键。
  - `type: below`（排他）：设置最大值。读数必须严格低于阈值才能通过。`value` 需提供 `number` 和 `unit_of_measurement`（用于字面功率值）或 `entity` 键。
  - `type: between`（包含）：定义一个范围。读数必须介于两个边界之间或等于其中一个边界才能通过。`value_min` 和 `value_max` 各需提供 `number` 和 `unit_of_measurement` 或 `entity` 键。
  - `type: outside`（排他）：定义一个范围外。读数必须超出任一边界才能通过。`value_min` 和 `value_max` 各需提供 `number` 和 `unit_of_measurement` 或 `entity` 键。

  使用字面数字时，请添加 `unit_of_measurement`，取值为支持的功率单位之一。

  支持的单位有 `mW`、`W`、`kW`、`MW`、`GW`、`TW` 和 `BTU/h`。

  使用 `entity` 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位 Home Assistant 无法转换，则条件不通过。
- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个实体时，控制结果的组合方式：

  - `any`（默认）：如果至少一个目标实体满足阈值，则通过。
  - `all`：只有当所有目标实体都满足阈值时才通过。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：读数必须满足阈值多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 要求读数保持在范围内 5 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/index.md)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 power sensor。

- **实体**：一个特定的 power sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 power sensor。
- **区域**：某个房间或区域中的每个 power sensor。
- **楼层**：某个楼层上的每个 power sensor。
- **标签**：共享某个标签的每个 power sensor。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 power sensor。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 了解更多

- 使用**功率值**检查条件运行时的当前负载。如果您想在读数变化或越过阈值时做出反应，请使用[功率变化](/home-assistant/triggers/power.changed/index.md)或[功率越过阈值](/home-assistant/triggers/power.crossed_threshold/index.md)。

- 支持的阈值可以使用固定值、具有功率设备类别的传感器、具有功率设备类别的数字实体，或来自[数字输入集成](/home-assistant/integrations/input_number/index.md)的用户创建的 辅助元素。

- 支持的功率单位有 `mW`、`W`、`kW`、`MW`、`GW`、`TW` 和 `BTU/h`。

- 处于 `unavailable` 或 `unknown` 状态的 Sensors 会被跳过。使用 **Any** 时，只要其他目标 sensors 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 sensors 都匹配，条件才通过。如果所有目标 sensors 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 当您使用传感器或辅助元素作为动态阈值时，其当前值会在条件运行时读取。

- 此条件适用于具有功率设备类别的传感器。

## 亲自尝试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅在洗衣机真正完成时通知

在 22:00，仅当洗衣机功率低于 3 W 并持续至少 5 分钟时，才发送通知。

- **触发器**：时间：22:00
- **条件**：功率值（低于 3 W）
  - **目标**：洗衣机功率传感器
  - **至少持续**：00:05:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>检查洗衣机是否空闲的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify only when the washing machine is really finished"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: power.is_value
      target:
        entity_id: sensor.washing_machine_power
      options:
        threshold:
          type: below
          value:
            number: 3
            unit_of_measurement: "W"
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The washing machine is idle and the cycle appears to be finished."
```

</details>

</details>

### 自动化：仅在用电量足够低时开启热水器加热

在 02:00，仅当当前家庭用电量低于 2500 W 时，才开启热水器加热开关。

- **触发器**：时间：02:00
- **条件**：功率值（低于 2500 W）
  - **目标**：主功率传感器
- **动作**：开启开关
  - **目标**：switch.water_heater_boost

<details>
<summary>开启热水器加热前检查功率的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on water heater boost when power use is low enough"
  triggers:
    - trigger: time
      at: "02:00:00"
  conditions:
    - condition: power.is_value
      target:
        entity_id: sensor.main_power
      options:
        threshold:
          type: below
          value:
            number: 2500
            unit_of_measurement: "W"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.water_heater_boost
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::
