> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 模板

**模板**（Template）条件会检查某个[模板](/home-assistant/docs/templating/index.md)当前是否渲染为 `true`。当没有其他条件能满足你的需求时，可以使用它。例如，模板可以比较两个传感器，或者检查启动自动化的触发器的数据。

如果其他条件（例如[状态](/home-assistant/conditions/state/index.md)或[数值状态](/home-assistant/conditions/numeric_state/index.md)）能进行相同的检查，那么那些条件更容易设置，之后也更容易阅读。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Template**。
5. 在 **Value template** 中，输入一个在自动化应继续时渲染为 `true` 的模板。
   - 要先测试你的模板，可以使用[模板编辑器](/home-assistant/docs/tools/dev-tools/index.md#template-editor-tab)。
6. 选择 **Save**。

### UI 中的选项

- **`Value template`**（必需）：要检查的模板。如果模板渲染为 `true`，则条件通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，使用 `condition: template`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: template
  value_template: >
    {{ state_attr('climate.living_room', 'temperature') | float(0) > 20 }}
```

</details>

当客厅恒温器的目标温度高于 20 时，此条件通过。

### YAML 中的选项

YAML 中的选项与 UI 中的相同。

- **`condition`**（`string`，必需）：条件类型。对于此条件，使用 `template`。
- **`value_template`**（`template`，必需）：要检查的模板。如果模板渲染为 `true`，则条件通过。

### 简写表示法

在 YAML 中，你也可以只写模板本身来表示模板条件，而无需 `condition` 和 `value_template`。以下示例与基本示例的效果相同：

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  conditions:
    - "{{ state_attr('climate.living_room', 'temperature') | float(0) > 20 }}"
```

</details>

你可以在 Home Assistant 接受条件的任何地方使用简写。这包括：

- 自动化的 `conditions`，可以单独使用，也可以与其他条件一起放在列表中
- **And**、**Or** 和 **Not** 块的 `conditions`
- **Choose** 选项的 `conditions`，以及 **Repeat** 块的 `while` 和 `until`
- **If-then** 块的 `if`
- 动作之间的 **Condition** 步骤，写作 `condition: "{{ ... }}"`

以下示例将两个简写模板与一个 **State** 条件组合在一起。三个条件都必须满足：

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  conditions:
    - "{{ is_state('person.sam', 'home') }}"
    - condition: state
      entity_id: alarm_control_panel.home
      state: "disarmed"
    - "{{ now().hour < 22 }}"
```

</details>

## 了解更多

- 只有当模板渲染为 `true` 时，条件才会通过。大小写无关紧要，因此 `True` 也可以通过。其他值（例如 `1`、`yes` 或 `on`）则不会通过。
- 使用 `and` 或 `or` 组合值并不总是渲染为 `true` 或 `false`。例如，`{{ my_list is defined and my_list }}` 会渲染列表本身。此时条件不会通过，即使列表不为空。要得到 `true` 或 `false`，请使用比较，例如 `{{ my_list is defined and my_list | length > 0 }}`。
- 如果模板出错，条件会因错误而失败。错误会显示在追踪（trace）中。
- 如果模板中的实体不可用或未知，`float` 和 `int` 将无法转换其状态，模板会因错误而失败。请为它们提供默认值，例如 `float(0)`，或者先使用 `has_value()` 检查实体。
- 在自动化中，模板可以使用 `trigger` 变量，它描述了是什么启动了自动化。详情请参阅[可用的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。
- 此条件会立即检查模板。如果要在模板变为 true 时启动自动化，请使用[模板触发器](/home-assistant/triggers/template/index.md)。
- 有关模板的更多信息，请参阅[自动化条件中的模板](/home-assistant/docs/templating/where-to-use/index.md#automation-conditions)。

## 亲自尝试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当室外更凉爽时建议开窗

在 18:00，此自动化会发送通知，但仅当室外比室内更凉爽时。

- **触发器**：时间
  - **At time**：18:00:00
- **条件**：模板
  - **Value template**：`{{ has_value('sensor.outdoor_temperature') and has_value('sensor.indoor_temperature') and states('sensor.outdoor_temperature') | float < states('sensor.indoor_temperature') | float }}`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>建议开窗的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Suggest opening the windows"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: template
      value_template: >
        {{ has_value('sensor.outdoor_temperature')
           and has_value('sensor.indoor_temperature')
           and states('sensor.outdoor_temperature') | float
               < states('sensor.indoor_temperature') | float }}
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "It's cooler outside. Open the windows to cool down the house."
```

</details>

</details>

### 自动化：仅在用电量大幅跳升时通知

当房屋的用电量发生变化时，此自动化会发送通知，但仅当用电量一次性上升超过 2000 W 时。模板使用 `trigger` 变量来比较旧值和新值。

- **触发器**：状态改变
  - **实体**：House power（`sensor.house_power`）
- **条件**：模板
  - **Value template**：`{{ trigger.from_state.state | is_number and trigger.to_state.state | float(0) - trigger.from_state.state | float > 2000 }}`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>用电量突增通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify about a big jump in power use"
  triggers:
    - trigger: state
      entity_id: sensor.house_power
  conditions:
    - condition: template
      value_template: >
        {{ trigger.from_state.state | is_number
           and trigger.to_state.state | float(0)
               - trigger.from_state.state | float > 2000 }}
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The power use of the house just went up by more than 2000 W."
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::

## 相关条件

探索相关条件：

- [状态](/home-assistant/conditions/state/index.md)：测试实体或其某个属性是否具有特定状态。

- [数值状态](/home-assistant/conditions/numeric_state/index.md)：测试实体状态中的数字，或其某个属性中的数字，是否高于或低于某个限值。
