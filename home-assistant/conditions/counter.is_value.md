> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 计数器值

当一个计数器 辅助元素 与你定义的阈值匹配时，**计数器值**条件通过。
你可以检查计数器是高于、低于、处于某个值范围内，还是超出该范围。
当你希望自动化仅在计数保持在某个限制以下、达到目标，或处于你设置的范围内时才继续运行时，可以使用此条件。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 转到 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分中，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择要检查的计数器辅助元素。你还可以选择区域、楼层、设备或标签。
5. 从为该目标显示的条件中，选择**计数器值**。
6. 在**阈值类型**下，设置应如何检查该值：
   1. 选择值必须是**高于**、**低于**、**在范围内**还是**超出范围**。
   2. 选择**数字**或**实体**：
      - **数字**：直接输入固定数字。
      - **实体**：使用 `counter`、`input_number` 或 `number` 实体作为阈值。
      - 对于**在范围内**或**超出范围**，你需要同时提供下限和上限的值或实体。
      - 如果你还没有辅助元素，请先单独创建一个 辅助元素，然后再在此处使用。
7. 在**条件通过如果**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
8. 在**至少持续**下，设置计数器必须在所选阈值内保持多长时间，条件才会通过。
9. 选择**保存**。

### UI 中的选项

- **`阈值类型`**：计数器必须满足的值，条件才会通过。**高于**和**低于**是排他的：计数器值等于阈值时不会通过。**在范围内**包含两个边界：计数器值等于任一边界时都会通过。**超出范围**排除两个边界：计数器值等于任一边界时不会通过。选择**数字**以使用固定值，或选择**实体**以使用 `counter`、`input_number` 或 `number` 实体的当前值。
- **`条件通过如果`**：当目标为多个计数器时，控制结果如何组合。选择**任意**，只要至少有一个目标计数器匹配即可通过；选择**全部**，则仅当所有目标计数器都匹配时才通过。默认为**任意**。
- **`至少持续`**：计数器必须在所选阈值内保持多长时间，条件才会通过。默认为 `00:00:00`，因此条件会立即通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件称为 `counter.is_value`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: counter.is_value
  target:
    entity_id: counter.exercise_breaks
  options:
    threshold:
      type: below
      value:
        number: 5
```

</details>

当 `counter.exercise_breaks` 低于 `5` 时，此条件通过。

要将计数器与另一个实体进行比较：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: counter.is_value
  target:
    entity_id: counter.water_reminders
  options:
    threshold:
      type: above
      value:
        entity: input_number.water_reminder_limit
```

</details>

当 `counter.water_reminders` 高于 `input_number.water_reminder_limit` 的当前值时，此条件通过。

要检查计数器是否保持在某个范围内：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: counter.is_value
  target:
    entity_id: counter.daily_check_ins
  options:
    threshold:
      type: between
      value_min:
        number: 2
      value_max:
        number: 4
```

</details>

当 `counter.daily_check_ins` 介于 `2` 和 `4` 之间时，此条件通过。

### YAML 中的选项

- **`threshold`**（`map`，必需）：计数器必须满足的值，条件才会通过：

  - `type: above`（不包含边界）：设置最小值。计数器值必须严格高于阈值才能通过。
  - `type: below`（不包含边界）：设置最大值。计数器值必须严格低于阈值才能通过。
  - `type: between`（包含边界）：定义范围。计数器值必须位于两个边界之间，或等于其中一个边界，才能通过。
  - `type: outside`（不包含边界）：定义范围外。计数器值必须超出任一边界才能通过。

  对于 `type: above` 和 `type: below`，使用 `value`，并搭配 `number` 或 `entity`。对于 `type: between` 和 `type: outside`，使用 `value_min` 和 `value_max`，每个都搭配 `number` 或 `entity`。实体可以来自 `counter`、`input_number` 或 `number` 域。例如：

  ```yaml
  threshold:
    type: between
    value_min:
      entity: input_number.break_goal_min
    value_max:
      number: 6
  ```

  当你使用实体时，会在评估条件时读取该实体的当前值。
- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个计数器时，控制结果如何组合。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：计数器必须在所选阈值内保持多长时间，条件才会通过。接受类似 `00:05:00` 的持续时间字符串，表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/index.md)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 counter 实体。

- **实体**：一个特定的 counter 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 counter 实体。
- **区域**：某个房间或区域中的每个 counter 实体。
- **楼层**：某个楼层上的每个 counter 实体。
- **标签**：共享某个标签的每个 counter 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 counter 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 处于 `unavailable` 或 `unknown` 状态的 Counters 会被跳过。使用 **Any** 时，只要其他目标 counters 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 counters 都匹配，条件才通过。如果所有目标 counters 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 如果计数器在**至少持续**时间结束前离开所选阈值，计时器会重置。

- 当你使用实体作为阈值时，Home Assistant 每次检查条件都会读取该实体的当前值。

## 亲自尝试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：达到每日目标后停止递增休息计数器

如果你使用计数器辅助元素跟踪短暂的运动休息，此条件可以在达到每日目标后停止计数。

- **触发器**：状态变化
  - **实体**：运动休息完成按钮辅助元素
- **条件**：计数器值
  - **目标**：运动休息计数器
  - **阈值类型**：低于 5
- **动作**：递增计数器

<details>
<summary>限制每日休息计数的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Increment the break counter only while it is below the daily goal"
  triggers:
    - trigger: state
      entity_id: input_button.exercise_break_done
  conditions:
    - condition: counter.is_value
      target:
        entity_id: counter.exercise_breaks
      options:
        threshold:
          type: below
          value:
            number: 5
  actions:
    - action: counter.increment
      target:
        entity_id: counter.exercise_breaks
```

</details>

</details>

### 自动化：仅在提醒计数器处于范围内时运行睡前脚本

如果你已为晚间任务创建脚本和计数器辅助元素，可以仅在计数器保持在所选范围内时运行该脚本。

- **触发器**：时间
  - **时间**：`21:00`
- **条件**：计数器值
  - **目标**：晚间提醒计数器
  - **阈值类型**：在 1 到 3 范围内
- **动作**：打开脚本

<details>
<summary>基于计数器的就寝脚本的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Run the bedtime script while the reminder counter is in range"
  triggers:
    - trigger: time
      at: "21:00:00"
  conditions:
    - condition: counter.is_value
      target:
        entity_id: counter.evening_reminders
      options:
        threshold:
          type: between
          value_min:
            number: 1
          value_max:
            number: 3
  actions:
    - action: script.turn_on
      target:
        entity_id: script.bedtime_checklist
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::
