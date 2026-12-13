---
title: 时间
condition: time
domain: homeassistant
description: 测试当前时间是在某个时间之后还是之前，或者今天是否为所选的星期几之一。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - schedule.is_on
  - calendar.is_event_active
search: false
---

# 时间

**时间**（Time）条件用于检查当前时间是否处于某个时间窗口内，或者今天是否为您所选的星期几之一。当自动化只应在特定时间继续执行时，可以使用它。例如，自动化只在白天以全亮度打开灯光，或者只在工作日发送提醒。

时间可以是一个固定时间，也可以是[日期和时间辅助元素](/home-assistant/integrations/input_datetime/)的值、时间实体或时间戳传感器。使用您自己创建的辅助元素，您可以在之后更改时间，而无需编辑自动化。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**时间**。
5. 至少设置以下其中一项：
   - 对于时间窗口的开始，在**之后**下，选择**固定时间**或**日期/时间辅助元素或时间戳类传感器的值**。然后输入时间，或选择实体。
   - 对于时间窗口的结束，在**之前**下执行相同操作。
   - 要只在某些天通过，请在**星期几**下选择这些天。
6. 选择**保存**。

### 用户界面中的选项

- **`After`**（可选）：时间窗口开始的时间。使用**固定时间**，或**日期/时间辅助元素或时间戳类传感器的值**。默认为**固定时间**。
- **`Before`**（可选）：时间窗口结束的时间。窗口在此时间之前结束。使用**固定时间**，或**日期/时间辅助元素或时间戳类传感器的值**。默认为**固定时间**。
- **`Days of the week`**（可选）：条件通过的天数。默认情况下，每天都通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，使用 `condition: time`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: time
  after: "08:00:00"
  before: "20:00:00"
```

</details>

此条件从 08:00 起直到 20:00 之前通过。

### YAML 中的选项

YAML 中的选项与用户界面中的相同。

- **`condition`**（`string`，必需）：条件类型。对于此条件，使用 `time`。
- **`after`**（`[time, string]`，可选）：时间窗口的开始，格式为 `HH:MM:SS`。除了时间之外，您还可以使用 `input_datetime` 辅助元素的实体 ID、`time` 实体，或具有 `timestamp` 设备类别的 `sensor` 实体。您必须设置 `after`、`before`、`weekday`，或它们的组合。
- **`before`**（`[time, string]`，可选）：时间窗口的结束，格式为 `HH:MM:SS`。除了时间之外，您还可以使用与 `after` 相同的实体。您必须设置 `after`、`before`、`weekday`，或它们的组合。
- **`weekday`**（`[string, list]`，可选）：条件通过的天数。使用一天或一个天数列表。有效值为 `mon`、`tue`、`wed`、`thu`、`fri`、`sat` 和 `sun`。

以下示例使用了两个您自己创建的日期和时间辅助元素，用于可在仪表盘上更改的安静时段：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: time
  after: input_datetime.quiet_hours_start
  before: input_datetime.quiet_hours_end
```

</details>

## 值得了解的信息

- 时间窗口在**之后**的时间准确开始，并在**之前**的时间之前结束。例如，**之后**设置为 15:00，**之前**设置为 02:00，条件在 15:00:00 通过，但在 02:00:00 不通过。
- 如果您只设置**之后**，条件从该时间起直到午夜通过。如果您只设置**之前**，条件从午夜起直到该时间通过。
- 如果**之前**早于**之后**，时间窗口将跨越午夜。例如，**之后**设置为 22:00，**之前**设置为 06:00，条件在夜间通过。
- **星期几**检查当前日期。在跨越午夜的时间窗口中，午夜之后的时间属于下一天。例如，在星期六的 01:00，只有选择了**星期六**条件才会通过。
- 如果您使用实体，则只计算其时间，日期会被忽略。如果时间实体或时间戳传感器不可用（`unavailable`）或未知（`unknown`），条件不会通过。
- 要检查工作日（包括公共假日），请使用 [Workday](/home-assistant/integrations/workday/) 集成。它会创建一个传感器，您可以使用[状态](/home-assistant/conditions/state/)条件进行检查。
- 对于每天变化的时间窗口，[日程辅助元素](/home-assistant/integrations/schedule/)可能更容易设置。您可以使用[日程已开启](/home-assistant/conditions/schedule.is_on/)进行检查。
- 此条件使用 Home Assistant 的时区。您可以在 [![Open **设置** > **系统** > **家庭信息** in your Home Assistant instance.](https://my.home-assistant.io/badges/general.svg)](https://my.home-assistant.io/redirect/general/) 中找到它。
- 此条件检查当前时间。要在特定时间启动自动化，请使用[时间](/home-assistant/triggers/time/)触发器。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：夜间调暗走廊灯

当夜间在走廊检测到移动时，此自动化以低亮度打开走廊灯。时间窗口跨越午夜，从 22:00 到 06:00。

- **触发器**：状态改变
  - **实体**：走廊移动（`binary_sensor.hallway_motion`）
  - **到**：已检测
- **条件**：时间
  - **之后**：22:00:00
  - **之前**：06:00:00
- **动作**：打开灯
  - **目标**：走廊灯（`light.hallway`）
  - **亮度**：10%

<details>
<summary>夜间调暗走廊灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Dim hallway light at night"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hallway_motion
      to: "on"
  conditions:
    - condition: time
      after: "22:00:00"
      before: "06:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
      data:
        brightness_pct: 10
```

</details>

</details>

### 自动化：工作日在起床时间后打开卧室百叶窗

当工作日在卧室检测到移动时，此自动化打开百叶窗，但仅在起床时间之后。起床时间来自一个您自己创建的、仅包含时间的[日期和时间辅助元素](/home-assistant/integrations/input_datetime/)。在此示例中，该辅助元素名为**起床时间**（`input_datetime.wake_up_time`）。

- **触发器**：状态改变
  - **实体**：卧室移动（`binary_sensor.bedroom_motion`）
  - **到**：已检测
- **条件**：时间
  - **之后**：日期/时间辅助元素或时间戳类传感器的值
    - 起床时间（`input_datetime.wake_up_time`）
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **动作**：打开窗帘
  - **目标**：卧室百叶窗（`cover.bedroom_blinds`）

<details>
<summary>工作日打开卧室百叶窗的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Open bedroom blinds after wake-up time"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bedroom_motion
      to: "on"
  conditions:
    - condition: time
      after: input_datetime.wake_up_time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.bedroom_blinds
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



- [日程处于开启状态](/home-assistant/conditions/schedule.is_on/)：测试一个或多个日程块当前是否处于活动状态。




- [日历事件进行中](/home-assistant/conditions/calendar.is_event_active/)：测试一个或多个日历是否有正在进行的事件。
