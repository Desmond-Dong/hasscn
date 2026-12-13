---
title: 人类可读的时长：timedelta_string
function_name: timedelta_string
description: 返回 timedelta 时长的人类可读字符串表示。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: datetime
return_type: string
limited: false
since: 2026.10
related_functions:
  - timedelta
  - as_timedelta
  - time_since
  - time_until
  - relative_time
search: false
---

# 人类可读的时长：timedelta_string

`timedelta_string` 模板函数将 timedelta 对象转换为人类可读的字符串，例如 "2 hours" 或 "1 day 30 minutes"。与 [`time_since`](/home-assistant/template-functions/time_since/) 和 [`time_until`](/home-assistant/template-functions/time_until/)（它们计算从当前时间到给定日期时间之间的时长）不同，`timedelta_string` 直接作用于已经计算好的 timedelta。当您已经通过减法运算或从传感器获得了时长，只想将其美观地显示出来时，这个函数就非常有用。

负的 timedelta 会使用其绝对值进行格式化。

您可以使用可选的 `precision` 参数控制详细程度，该参数决定包含多少个时间组成部分（年、月、天、小时、分钟、秒）。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ timedelta_string(trigger.to_state.last_changed - trigger.from_state.last_changed) }}
```

输出（`string`）：`15 minutes`

**作为过滤器**

```jinja
{{ (trigger.to_state.last_changed - trigger.from_state.last_changed) | timedelta_string }}
```

输出（`string`）：`15 minutes`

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
timedelta_string(
    value: timedelta,
    precision: int = 1,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`timedelta`，必需）：要格式化为人类可读字符串的 timedelta 对象。如果该值不是 timedelta，则原样返回。
- **`precision`**（`integer`，可选，默认 `1`）：输出中包含的时间组成部分的数量，取值范围为 1 到 6。精度为 1 时可能返回 "2 hours"，而精度为 2 时可能返回 "2 hours 30 minutes"。使用 0 可包含所有组成部分。精度越高，细节越多。

## 控制精度

默认情况下，`timedelta_string` 仅返回最大的时间组成部分。提高精度可以包含更多细节。

```jinja
{{ timedelta_string(timedelta(hours=2, minutes=30), 1) }}
```

输出（`string`）：`3 hours`

```jinja
{{ timedelta_string(timedelta(hours=2, minutes=30), 2) }}
```

输出（`string`）：`2 hours 30 minutes`

```jinja
{{ timedelta_string(timedelta(hours=1, minutes=54, seconds=33), 0) }}
```

输出（`string`）：`1 hour 54 minutes 33 seconds`

## 需要了解的信息

- 如果输入不是 timedelta，则原样返回。
- 负的 timedelta 会使用其绝对值进行格式化。
- 短于一秒的时长返回 `"0 seconds"`。
- 如果您想进行相反的操作——显示某个日期时间距今多久，或距离未来某个日期时间还有多久——请改用 [`time_since`](/home-assistant/template-functions/time_since/) 或 [`time_until`](/home-assistant/template-functions/time_until/)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 显示门已打开多久

在自动化中显示两次状态变化之间经过的时间。

```jinja
{% set open_for = trigger.to_state.last_changed - trigger.from_state.last_changed %}
Open for {{ timedelta_string(open_for, 2) }}
```

输出（`string`）：`Open for 15 minutes 30 seconds`

### 格式化来自传感器的时长

一些集成以 ISO 8601 字符串的形式提供时长。解析并显示它们。

```jinja
{% set duration = as_timedelta(states("sensor.runtime")) %}
Running for {{ timedelta_string(duration) }}
```

输出（`string`）：`Running for 3 hours`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [创建时间长度：timedelta](/home-assistant/template-functions/timedelta/) - 根据数值时间组件创建 timedelta 对象。




- [解析持续时间字符串：as_timedelta](/home-assistant/template-functions/as_timedelta/) - 将 ISO 8601 持续时间字符串解析为 timedelta 对象。




- [人类可读的时间间隔：time_since](/home-assistant/template-functions/time_since/) - 返回一个人类可读的字符串，描述自某个日期时间以来经过了多少时间。




- [人类可读的剩余时间：time_until](/home-assistant/template-functions/time_until/) - 返回一个人类可读的字符串，描述距离某个日期时间还剩多少时间。




- [相对时间（已弃用）：relative_time](/home-assistant/template-functions/relative_time/) - 返回一个人类可读的字符串，描述某个日期时间距今多久。
