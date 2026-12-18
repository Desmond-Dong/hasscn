> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 太阳

**太阳**条件检查当前时间是在日出或日落之前还是之后。您可以通过偏移量将这些时间提前或延后。例如，该条件可以在日落前一小时开始通过。

这是一个较早的条件。当您选择**添加条件**时，它已不在列表中，但使用它的自动化仍会继续工作。对于新的自动化，请使用**太阳**组中的条件，例如[太阳已升起](/home-assistant/conditions/sun.is_up/index.md)或[太阳高度角](/home-assistant/conditions/sun.elevation/index.md)。本页面帮助您阅读和修改已经使用**太阳**条件的自动化。

## 为新自动化选择太阳条件

对于新的自动化，请改用以下条件：

- 白天，从日出到日落：[太阳已升起](/home-assistant/conditions/sun.is_up/index.md)
- 夜间，从日落到日出：[太阳已落下](/home-assistant/conditions/sun.is_set/index.md)
- 日出或日落前后，代替偏移量：[太阳高度角](/home-assistant/conditions/sun.elevation/index.md)
  - 角度比固定的时间偏移量更能随季节跟随室外的光线变化。
- 从日落到午夜：[太阳已落下](/home-assistant/conditions/sun.is_set/index.md)，配合一个将**晚于**设置为 12:00 的[时间](/home-assistant/conditions/time/index.md)条件
  - 这适用于太阳在 12:00 之前升起并在 12:00 之后落下的任何地方。
- 从午夜到日出：[太阳已落下](/home-assistant/conditions/sun.is_set/index.md)，配合一个将**早于**设置为 12:00 的[时间](/home-assistant/conditions/time/index.md)条件
  - 这适用于太阳在 12:00 之前升起并在 12:00 之后落下的任何地方。

## 在 UI 中编辑此条件

当您打开一个使用**太阳**条件的自动化时，编辑器会显示其选项：

- **`Condition type`**（必需）：条件是检查事件之前的时间、事件之后的时间，还是两个事件之间的时间。
- **`After`**（可选）：用于**晚于**和**介于之间**。条件从此事件开始通过。选择**日出**或**日落**。
- **`After offset`**（可选）：调整**晚于**的时间。默认情况下没有偏移量。正的时长会使时间延后，负的时长会使时间提前。
- **`Before`**（可选）：用于**早于**和**介于之间**。条件在此事件之前通过。选择**日出**或**日落**。
- **`Before offset`**（可选）：调整**早于**的时间。默认情况下没有偏移量。正的时长会使时间延后，负的时长会使时间提前。

要切换到较新的条件，请删除**太阳**条件，然后从**太阳**组中添加一个。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，该条件使用 `condition: sun`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: sun
  after: sunset
  after_offset: "-01:00:00"
```

</details>

这会在日落前一小时到午夜之间通过。

### YAML 中的选项

YAML 中的选项与 UI 中相同。您无需设置**条件类型**，而是设置 `before`、`after` 或两者。

- **`condition`**（`string`，必需）：条件类型。对于此条件，请使用 `sun`。
- **`after`**（`string`，可选）：条件开始通过的事件。使用 `sunrise` 或 `sunset`。您必须设置 `after`、`before` 或两者。
- **`after_offset`**（`[string, integer, map]`，可选，默认 `00:00:00`）：调整 `after` 的时间。使用 `HH:MM:SS`、秒数，或包含 `days`、`hours`、`minutes` 和 `seconds` 的时长。负值会使时间提前，例如 `"-01:00:00"`。
- **`before`**（`string`，可选）：条件通过到的事件。使用 `sunrise` 或 `sunset`。您必须设置 `after`、`before` 或两者。
- **`before_offset`**（`[string, integer, map]`，可选，默认 `00:00:00`）：调整 `before` 的时间。使用与 `after_offset` 相同的格式。

## 了解更多

- 该条件使用当天的日出和日落时间。一天从午夜开始，到午夜结束。
  - 如果只设置了**早于**，条件从午夜到该时间之间通过。
  - 如果只设置了**晚于**，条件从该时间到午夜之间通过。
- 将**晚于**设置为日出、**早于**设置为日落时，条件在白天通过。
- 将**晚于**设置为日落、**早于**设置为日出时，条件在夜间通过。在这种组合下，条件从日落到午夜，以及从午夜到日出之间通过。
- 下图显示了每种组合何时通过。在此示例中，日出时间为 06:00，日落时间为 18:00。绿色区域显示条件通过的时间。
  ![图表显示太阳条件何时通过，日出时间为 06:00，日落时间为 18:00](/home-assistant/images/docs/scripts/sun-conditions.svg)
- 在极地附近，有些日子没有日出或日落。在这些日子里，使用缺失事件的条件不会通过。[太阳已升起](/home-assistant/conditions/sun.is_up/index.md)和[太阳高度角](/home-assistant/conditions/sun.elevation/index.md)在这些日子里也能正常工作。

## 示例

这些示例展示了使用**太阳**条件的自动化，以及在新自动化中应改用什么。

### 自动化：夜间有移动时打开门廊灯

当门廊移动传感器检测到移动时，此自动化会打开门廊灯，但仅在日落和日出之间。

- **触发器**：状态改变
  - **实体**：门廊移动（`binary_sensor.porch_motion`）
  - **到**：已检测到
- **条件**：太阳
  - **条件类型**：介于之间
  - **晚于**：日落
  - **早于**：日出
- **动作**：打开灯
  - **目标**：门廊灯（`light.porch`）

在新的自动化中，请改用[太阳已落下](/home-assistant/conditions/sun.is_set/index.md)。

<details>
<summary>夜间门廊灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Porch light on motion at night"
  triggers:
    - trigger: state
      entity_id: binary_sensor.porch_motion
      to: "on"
  conditions:
    - condition: sun
      after: sunset
      before: sunrise
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
```

</details>

</details>

### 自动化：07:00 打开百叶窗，但仅在日出之后

在 07:00，此自动化会打开卧室百叶窗，但仅在太阳升起至少 30 分钟后。在冬季，当太阳升起较晚时，自动化不会打开百叶窗。

- **触发器**：时间
  - **在时间**：07:00:00
- **条件**：太阳
  - **条件类型**：晚于
  - **晚于**：日出
  - **晚于偏移量**：00:30:00
- **动作**：打开窗帘罩
  - **目标**：卧室百叶窗（`cover.bedroom_blinds`）

在新的自动化中，请改用[太阳高度角](/home-assistant/conditions/sun.elevation/index.md)。选择一个与您想要的光线相匹配的角度，例如高于 5°。太阳到达该角度的时间会随季节变化。如果您需要精确的日出后 30 分钟，请在 YAML 中保留**太阳**条件。

<details>
<summary>日出后打开窗帘的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Open the blinds after sunrise"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: sun
      after: sunrise
      after_offset: "00:30:00"
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.bedroom_blinds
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

- [太阳已升起](/home-assistant/conditions/sun.is_up/index.md)：测试太阳是否已升起。

- [太阳已落山](/home-assistant/conditions/sun.is_set/index.md)：测试太阳是否已落山。

- [太阳高度角](/home-assistant/conditions/sun.elevation/index.md)：将太阳的高度角与您设置的阈值进行比较。
