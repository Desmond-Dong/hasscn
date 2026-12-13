---
title: 人类可读的时间间隔：time_since
function_name: time_since
description: 返回一个人类可读的字符串，描述自某个日期时间以来经过了多少时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: datetime
return_type: string
limited: false
since: 2024.11
related_functions:
  - time_until
  - timedelta_string
  - relative_time
  - now
  - as_datetime
  - as_timestamp
search: false
---

# 人类可读的时间间隔：time_since

`time_since` 模板函数返回一个人类可读的字符串，描述自给定的 datetime（日期时间）以来经过了多少时间。给它一个过去的日期时间，它会返回类似"2 hours"或"3 days 5 hours"的结果，而不是原始的秒数。

当你想以自然、易读的格式显示经过的时间时，这非常有用。例如，在仪表盘上显示"最后在线于 45 分钟前"、显示一扇门已经开了多久，或者报告传感器上次更新是多久以前。该函数仅适用于过去的日期时间。对于未来的日期时间，请改用 [`time_until`](/home-assistant/template-functions/time_until/)。你可以使用可选的 precision 参数来控制详细程度，该参数决定包含多少个时间组成部分（年、月、日、小时、分钟、秒）。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ time_since(states.binary_sensor.front_door.last_changed) }}
```

输出（`string`）：`2 hours`

**作为过滤器**

```jinja
{{ states.binary_sensor.front_door.last_changed | time_since }}
```

输出（`string`）：`2 hours`

## 函数签名

签名是该模板函数的技术摘要。它显示了函数的名称、它接受的值（称为参数），以及每个参数期望的数据类型（例如一段文本或一个数字）。

带有 `=` 且其后跟有值的函数参数是可选的。如果省略这些参数，将自动使用所示的默认值。

不带 `=` 的函数参数通常是必需的。少数可选参数没有默认值，因此签名中它们同样不带 `=`。要确认某个参数是否为必需参数，请查看签名下方的参数列表。每个参数都标记为 **Required**（必需）或 **Optional**（可选）。

最常见的没有默认值的可选参数是 `default`。`default` 参数用于设置函数无法产生结果时返回的值，例如，当 `float` 收到的文本不是数字时。如果省略 `default`，就没有回退值，因此大多数函数会引发错误，模板也会失败。每个函数的参数列表会说明具体会发生什么。如果设置了 `default`，函数将改为返回你设置的值。

<details>
<summary>如何阅读函数签名</summary>

下面以 `round` 过滤器的签名为例：

```text
round(
    value: Any,
    precision: int = 0,
    method: str = "common",
    default: Any,
) -> float | int | Any
```

- `round` 是函数的名称。
- 括号内是参数。每个参数都有一个名称，其后是冒号和该参数期望的值类型。类型只是告诉你应传递哪种值。对于 `default: Any`，你传递的是任意类型的值，例如 `0` 或 `"unknown"`，而不是 `Any` 这个词。
- `= 0` 和 `= "common"` 是默认值。你可以省略 `precision` 和 `method`，`round` 会使用这些默认值。
- `default` 没有 `=`，但参数列表将 `default` 标记为可选。如果省略 `default`，且 `round` 收到的值不是数字，`round` 会引发错误。
- `->` 显示函数返回值的类型。
- 在签名中，`|` 表示"或"。该函数返回一个小数、一个整数，或你作为 `default` 传递的值。

`round` 是一个过滤器，因此第一个参数 `value` 就是 `|` 之前的值。例如，`{{ 3.14159 | round(2) }}` 返回 `3.14`。

你会最常看到的类型：

- `str`：文本，例如 `"hello"`
- `int`：整数，例如 `5`
- `float`：小数，例如 `3.14`
- `bool`：`true` 或 `false`
- `list`：值列表，例如 `[1, 2, 3]`。`list[str]` 是一个文本列表。
- `dict`：键值对的集合，例如 `{"name": "Kitchen"}`
- `datetime` 和 `timedelta`：日期和时间，以及持续时间。详情请参阅[日期和时间](/home-assistant/docs/templating/dates-and-times/)。
- `None`：无值
- `Any`：任意类型的值

有些签名使用特殊形式：

- `*args` 表示你可以传递任意数量的值，以逗号分隔。例如，`average(1, 2, 3)`。
- `value | name(...)` 表示该函数是一个过滤器。`|` 之前的值会作为第一个参数传递给该过滤器。有些过滤器的签名（例如 `round` 的示例）则将该值显示为括号内的第一个参数。

</details>

```signature
time_since(
    value: datetime,
    precision: int = 1,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`datetime`，必需）：一个表示过去某个时间点的日期时间对象。该函数计算此日期时间与现在之间经过的时间。
- **`precision`**（`integer`，可选，默认 `1`）：输出中包含的时间组成部分的数量。precision 为 1 时可能返回"2 hours"，而 precision 为 2 时可能返回"2 hours 30 minutes"。precision 越高，细节越多。使用 0 可包含所有非零的时间组成部分。

## 控制精度

默认情况下，`time_since` 仅返回最大的时间组成部分。提高 precision 可以包含更多细节。

```jinja
{{ time_since(states.binary_sensor.front_door.last_changed, 1) }}
```

输出（`string`）：`2 hours`

```jinja
{{ time_since(states.binary_sensor.front_door.last_changed, 3) }}
```

输出（`string`）：`2 hours 15 minutes 10 seconds`

## 需要了解的事项

- 仅适用于过去的日期时间。未来的日期时间会原样返回，不会报错。对于未来的日期时间，请改用 [`time_until`](/home-assistant/template-functions/time_until/)。
- 显示的最后一个单位会四舍五入到最接近的整数，其他单位则被截断。例如，2 小时 45 分钟在 precision 为 1 时会得到 `"3 hours"`。
- 由于这种舍入方式，结果不会进位到下一个单位。例如，59 分 40 秒会得到 `"60 minutes"`，而不是 `"1 hour"`。
- 为零的单位会被跳过，且不计入 precision。例如，2 小时 15 秒在 precision 为 2 时会得到 `"2 hours 15 seconds"`。
- 短于半秒的时长会返回 `"0 seconds"`。
- 如果输入不是日期时间，则原样返回。这包括 `none`，即 [`as_datetime`](/home-assistant/template-functions/as_datetime/) 对 `unknown` 等状态返回的值。
- 接受没有时区的日期时间，它们会被视为你的本地时间。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 显示门已经开了多久

在仪表盘上显示门打开后经过的时间。

```jinja
{{
  "Open for "
  ~ time_since(states.binary_sensor.front_door.last_changed)
}}
```

输出（`string`）：`Open for 2 hours`

### 在通知中显示详细的经过时间

发送一条 通知，其中包含更详细的经过时间分解。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The washing machine has been running for
          {{ time_since(states.sensor.washer_start.last_changed, 2) }}.
```

</details>

### 显示某人最后在线的时间

为人员追踪器创建一个"最后在线"显示。

```jinja
{{
  "Last seen "
  ~ time_since(states.person.paulus.last_changed) ~ " ago"
}}
```

输出（`string`）：`Last seen 45 minutes ago`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::



















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [人类可读的剩余时间：time_until](/home-assistant/template-functions/time_until/) - 返回一个人类可读的字符串，描述距离某个日期时间还剩多少时间。




- [人类可读的时长：timedelta_string](/home-assistant/template-functions/timedelta_string/) - 返回 timedelta 时长的人类可读字符串表示。




- [相对时间（已弃用）：relative_time](/home-assistant/template-functions/relative_time/) - 返回一个人类可读的字符串，描述某个日期时间距今多久。




- [当前本地日期和时间：now](/home-assistant/template-functions/now/) - 返回您所在本地时区的当前日期和时间。




- [转换为日期时间：as_datetime](/home-assistant/template-functions/as_datetime/) - 将字符串或时间戳转换为日期时间对象。




- [转换为 UNIX 时间戳：as_timestamp](/home-assistant/template-functions/as_timestamp/) - 将日期时间对象或字符串转换为 UNIX 时间戳。
