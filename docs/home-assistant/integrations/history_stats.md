---
title: History Stats
ha_release: 0.39
ha_domain: history_stats
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: helper
ha_category:
  - Calculate a value
ha_iot_class: Local Polling
ha_quality_scale: internal
ha_config_flow: true
ha_platforms:
  - diagnostics
  - sensor
description: 关于如何将历史统计集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**History stats**（历史统计）集成 利用 [`history`](/home-assistant/integrations/history/) 集成的数据，为其他集成或平台提供快速统计信息。

它可以跟踪某个 实体 在自定义时间段内处于特定状态多长时间。

可以跟踪的内容示例：

- 本周你在家的时长
- 昨天灯亮了多长时间
- 今天你看了多长时间的电视

## 配置

要将 History Stats helper 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=history_stats)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在屏幕顶部，选择标签页：[![Open **Helpers** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/)。
- 在右下角，选择
  [![Open Create helper in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=history_stats) 按钮。

- 搜索 **History Stats** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

有关这些配置选项的更多信息和示例，请参阅 [YAML 配置](#yaml-configuration)

- **`Name`**：传感器应使用的名称。
- **`Entity`**：提供输入的实体。
- **`State`**：输入实体的哪些状态会被计入统计。
- **`Type`**：`time`、`ratio` 或 `count` 中的任意一种。
- **`Start`**：测量开始时间（时间戳或日期时间）。可以是模板。
- **`End`**：测量结束时间（时间戳或日期时间）。可以是模板。
- **`Duration`**：测量的持续时间。
- **`State class`**：传感器的 [state_class](/home-assistant/integrations/sensor/#state-class)。
- **`Minimum duration of measurement`**：计算时纳入统计的测量最短持续时间（默认为 0，即包含所有测量）。可用于从统计中排除短暂的状态变化。

## YAML 配置

要启用历史统计传感器，请将以下几行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: history_stats
    name: Lamp ON today
    entity_id: light.my_lamp
    state: "on"
    type: time
    start: "{{ today_at() }}"
    end: "{{ now() }}"
```

```yaml
entity_id:
  description: 您要跟踪的实体。
  required: true
  type: string
unique_id:
  description: 唯一标识此实体的 ID。将其设置为一个唯一值，以便通过 UI 进行自定义。
  required: false
  type: string
state:
  description: 您要跟踪的状态。
  required: true
  type: [list, string]
name:
  description: 在前端显示的名称。请注意，Home Assistant 会使用它来生成传感器的 `object_id`，因此建议选择一个唯一的名称，并通过[自定义](/home-assistant/integrations/homeassistant/#friendly_name)或[仪表盘](/home-assistant/dashboards/entities/#name)来更改前端显示的名称。
  required: false
  default: unnamed statistics
  type: string
type:
  description: "传感器的类型：`time`、`ratio` 或 `count`。"
  required: false
  default: time
  type: string
start:
  description: 测量开始时间（时间戳或日期时间）。
  required: false
  type: template
end:
  description: 测量结束时间（时间戳或日期时间）。
  required: false
  type: template
duration:
  description: 测量的持续时间。
  required: false
  type: time
state_class:
  description: "传感器的 [state_class](/home-assistant/integrations/sensor/#state-class)。可以是 `null`、`measurement` 或 `total_increasing`（`ratio` 类型不允许使用）。"
  required: false
  default: measurement
  type: string
min_state_duration:
  description: 计算时纳入统计的测量最短持续时间。用作过滤器，从统计中移除短暂的状态变化。
  required: false
  default: 0
  type: time
```

:::note
您必须在 `start`、`end` 和 `duration` 中**恰好提供 2 个**。
<br/>
  您可以使用 [模板扩展](/home-assistant/docs/templating/)（如 `now()` 或 `as_timestamp()`）来处理动态日期，如下面的示例所示。
:::

## 传感器类型

根据您选择的传感器类型，`history_stats` 集成可以显示不同的值：

- **time**：默认值，即被跟踪的时间，以小时为单位
- **ratio**：被跟踪的时间除以您的时间段长度，以百分比表示
- **count**：在时间段内被跟踪实体匹配所配置状态的次数。它统计的是状态（例如，灯在时间段内处于 `on` 状态的次数），而不是状态转换的次数（例如，灯被*打开*的次数）。区别在于，如果实体在时间段开始时已经处于目标状态，这种情形也会被此传感器类型计入。如果为 state 选项提供了状态列表，则定义的状态之间的转换都被视为同一事件的一部分，不会增加计数。

:::note
对于使用不滑动的时间段（例如每小时重置一次，而不是考虑过去 60 分钟）的 **time** 或 **count** 传感器，请将 `state_class` 设置为 `total_increasing`，以生成跟踪 `sum` 的统计信息。这在模拟具有固定重置周期的 `utility_meter` 辅助元素（helper）的行为时非常有用。
:::

## 时间段

`history_stats` 集成将在一个精确的时间段内执行测量。您应始终提供以下 3 项中的 2 项：
- 时间段何时开始（`start` 变量）
- 时间段何时结束（`end` 变量）
- 时间段有多长（`duration` 变量）

由于 `start` 和 `end` 变量可以是日期时间或时间戳，因此您几乎可以配置任何想要的时间段。

### 持续时间

当时间段固定时，会使用 duration 变量。支持多种 duration 语法，如下所示。

```yaml
# 6 hours
duration: "06:00"
```

```yaml
# 1 minute, 30 seconds
duration: "00:01:30"
```

```yaml
# 2 hours and 30 minutes
duration:
  # supports seconds, minutes, hours, days
  hours: 2
  minutes: 30
```

:::note
如果持续时间超过了 `recorder` 集成存储的历史记录天数（`purge_keep_days`），历史统计传感器将无法获得查看整个持续时间所需的全部信息。例如，如果 `purge_keep_days` 设置为 7，那么持续时间为 30 天的历史统计传感器将仅基于最近 7 天的历史记录报告数值。
:::

:::note
历史统计传感器会在源实体发生变化时更新，如果没有源变化，则每分钟更新一次。使用不能被一分钟整除的固定持续时间时，请记住这一点。
:::

## 最短状态持续时间

最短状态持续时间变量用于从统计中排除短暂的状态变化。在此示例中，短于 2 分钟的状态变化将被排除在统计之外。例如，这对于排除设备的短暂断开连接非常有用。

```yaml
# 2 minutes
min_state_duration: "00:02:00"
```

## 视频教程
本视频教程讲解了如何使用历史统计。它还展示了如何创建每日柱状图，以可视化诸如占用情况或某个房间中灯亮了多长时间等信息。

<lite-youtube videoid="BMlU4SynQBY" videotitle="How To Master Graphs to Monitor Occupancy and Device Usage in Home Assistant" posterquality="maxresdefault"></lite-youtube>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

:::important
在为 `start`、`end` 或 `duration` 编写模板时，建议使用 [`today_at('HH:MM')`](/home-assistant/docs/templating/dates-and-times/#today_at) 等辅助方法，而不是使用 `now() + timedelta(...)` 结合 `.replace(hour=..., minute=...)` 进行手动日期时间计算。在夏令时开始或结束的日期，替换本地时间的小时字段可能会落入被跳过或重复的小时，从而悄无声息地产生错误的时间戳。`today_at()` 始终返回有效的本地日期时间，是处理本地时间边界的更安全的构建块。更多背景信息，请参阅[模板中的日期和时间](/home-assistant/docs/templating/dates-and-times/)。
:::

以下是一些您可以使用的时间段示例，以及应在 `configuration.yaml` 中编写的内容：

**今天**：从当天 00:00 开始，到当前时刻结束。

```yaml
    start: "{{ today_at('00:00') }}"
    end: "{{ now() }}"
    state_class: total_increasing
```

**昨天**：在今天 00:00 结束，持续 24 小时。

```yaml
    end: "{{ today_at('00:00') }}"
    duration:
      hours: 24
```

**今天早上（6 点 - 11 点）**：从今天 6 点开始，持续 5 小时。

```yaml
    start: "{{ today_at('06:00') }}"
    duration:
      hours: 5
```

**本周**：从上周一 00:00 开始，到当前时刻结束。

这里，上周一是今天 00:00 减去当前星期几（周一为 0，周日为 6）。

```yaml
    start: "{{ today_at('00:00') - timedelta(days=now().weekday()) }}"
    end: "{{ now() }}"
```

**本月**：从本月第一天 00:00 开始，到当前时刻结束。

```yaml
    start: "{{ today_at('00:00').replace(day=1) }}"
    end: "{{ now() }}"
```

**上个月**：从上个月第一天 00:00 开始，到本月第一天结束。

```yaml
    start: "{{ (today_at('00:00').replace(day=1) - timedelta(days=1)).replace(day=1) }}"
    end: "{{ today_at('00:00').replace(day=1) }}"
```

**下一个下午 4 点**：24 小时，从上一个下午 4 点到下一个下午 4 点。如果今天还没到下午 4 点，则时间段从昨天下午 4 点到今天下午 4 点。如果今天已到或过了下午 4 点，则时间段从今天下午 4 点到明天下午 4 点。更改开始时间时，请相应地调整 `today_at()` 中的小时。

```yaml
    end: >-
      {% set today_4pm = today_at('16:00') %}
      {{
        today_4pm if now() < today_4pm
        else today_4pm + timedelta(days=1)
      }}
    duration:
      hours: 24
```

**过去 30 天**：在今天 00:00 结束，持续 30 天。很简单。

```yaml
    end: "{{ today_at('00:00') }}"
    duration:
      days: 30
```

**您的全部历史记录**：从时间戳 = 0 开始，到当前时刻结束。

```yaml
    start: "{{ 0 }}"
    end: "{{ now() }}"
```

:::tip
Home Assistant UI 中的 `/developer-tools/template` 页面可以帮助您检查 `start`、`end` 或 `duration` 的值是否正确。如果您想检查时间段是否正确，只需点击您的组件，`from` 和 `to` 属性将以美观的格式显示时间段的开始和结束。
:::
