> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 文本等于

当文本（text）实体持有特定值时，**文本等于**条件通过。它同时适用于[文本](/home-assistant/integrations/text/index.md)实体和[文本辅助元素](/home-assistant/integrations/input_text/index.md)。可用它根据存储的备注对自动化进行分支，仅在设备报告已知状态字符串时继续，或检查代码辅助元素是否与预期值匹配。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**文本等于**：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**And if**部分，选择**添加条件**。
4. 选择要检查的内容。在**By target**下（参见[目标](#targets)），选择要检查的文本实体或文本辅助元素。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择**文本等于**。
6. 在**Value**下，输入实体必须匹配的文本。
7. 在**Condition passes if**下（参见[行为](#behavior-with-multiple-targets)），选择**Any**或**All**。
8. 在**For at least**下，设置实体必须已持有该值的时长。
9. 选择**保存**。

### UI 中的选项

- **`Value`**（必需）：条件通过时实体必须匹配的文本。比较是精确且区分大小写的。
- **`Condition passes if`**（可选）：当目标为多个文本实体时，控制是**Any**（任一）目标实体必须匹配该值，还是**All**（全部）目标实体必须匹配。
- **`For at least`**（可选）：条件通过时实体必须已持有该值的时长。默认为零（无最短时长要求）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，此条件写作 `text.is_equal_to`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: text.is_equal_to
  target:
    entity_id: input_text.house_mode
  options:
    value: "away"
```

</details>

当 `input_text.house_mode` 被设置为 `away` 时，此条件通过。

### YAML 中的选项

- **`value`**（`string`，必需）：条件通过时实体必须匹配的文本。比较是精确且区分大小写的。
- **`behavior`**（`string`，可选，默认 `any`）：当目标为多个文本实体时，控制是 `any` 还是 `all` 目标实体必须匹配该值。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：条件通过时实体必须已持有该值的时长。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/index.md)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 text entity or text helper。

- **实体**：一个特定的 text entity or text helper，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 text entity or text helper。
- **区域**：某个房间或区域中的每个 text entity or text helper。
- **楼层**：某个楼层上的每个 text entity or text helper。
- **标签**：共享某个标签的每个 text entity or text helper。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 text entity or text helper。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 了解更多

- 比较是精确且区分大小写的：`Away` 和 `away` 不相等。

- 处于 `unavailable` 或 `unknown` 状态的 Text entities 会被跳过。使用 **Any** 时，只要其他目标 text entities 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 text entities 都匹配，条件才通过。如果所有目标 text entities 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 若要在文本值发生变化时做出反应，而不是测试当前值，请使用[文本已更改](/home-assistant/triggers/text.changed/index.md)触发器。

## 亲自尝试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅在房屋模式设置为离开时运行告别例程

当你离开家时，此自动化会先检查**house mode**辅助元素是否设置为 `away`，然后才关闭灯光并锁门。

- **触发器**：状态已更改：人员离开家
- **条件**：文本等于
  - **目标**：House mode
  - **值**：`away`
- **动作**：关闭灯
  - **目标**：客厅灯
- **动作**：上锁
  - **目标**：前门

<details>
<summary>离家模式告别流程的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Goodbye routine when house mode is away"
  triggers:
    - trigger: state
      entity_id: person.me
      from: "home"
  conditions:
    - condition: text.is_equal_to
      target:
        entity_id: input_text.house_mode
      options:
        value: "away"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.living_room
    - action: lock.lock
      target:
        entity_id: lock.front_door
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::
