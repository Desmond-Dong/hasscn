---
title: 解析持续时间字符串：as_timedelta
function_name: as_timedelta
description: 将 ISO 8601 持续时间字符串解析为 timedelta 对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: datetime
return_type: timedelta
limited: true
since: 2021.12
related_functions:
  - timedelta
  - timedelta_string
  - now
  - as_datetime
  - as_timestamp
search: false
---

# 解析持续时间字符串：as_timedelta

`as_timedelta` 模板函数解析 ISO 8601 持续时间字符串并返回一个 Python timedelta 对象。给它一个类似 "PT1H30M"（1 小时 30 分钟）或 "P2DT6H"（2 天 6 小时）的字符串，它会返回一个可用于时间计算的 timedelta。

某些 集成 和外部服务以 ISO 8601 格式提供持续时间。要在计算中使用这些值，例如将持续时间加到当前时间，或比较某项操作将花费多长时间，你需要先将它们转换为 timedelta 对象。`as_timedelta` 会为你完成此操作。如果你需要从数值（天、小时、分钟）创建 timedelta，而不是解析字符串，请改用 [`timedelta`](/home-assistant/template-functions/timedelta/)。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ as_timedelta("PT1H30M") }}
```

输出（`timedelta`）：`1:30:00`

**作为过滤器**

```jinja
{{ "PT1H30M" | as_timedelta }}
```

输出（`timedelta`）：`1:30:00`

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
as_timedelta(
    value: str,
) -> timedelta | None
```

### 函数参数

以下参数可提供给此函数。

- **`value`**（`string`，必需）：要解析的 ISO 8601 持续时间字符串。常见格式包括 "PT1H"（1 小时）、"PT30M"（30 分钟）、"P1D"（1 天）和 "P2DT6H30M"（2 天 6 小时 30 分钟）。如果无法解析该字符串，则返回 `None`。

## ISO 8601 持续时间格式

ISO 8601 持续时间格式使用 `P` 作为前缀，后跟日期组成部分，并使用 `T` 分隔时间组成部分：

- `P1D` - 1 天
- `PT1H` - 1 小时
- `PT30M` - 30 分钟
- `PT45S` - 45 秒
- `P2DT6H30M` - 2 天 6 小时 30 分钟

```jinja
{{ as_timedelta("P2DT6H30M") }}
```

输出（`timedelta`）：`2 days, 6:30:00`

## 注意事项

- 当字符串无法解析时返回 `None`，因此在执行算术运算前要防范数据缺失。
- 仅接受 ISO 8601 持续时间格式。像 `"1h30m"` 这样的普通字符串将无法使用。对于数值输入，请使用 [`timedelta`](/home-assistant/template-functions/timedelta/)。
- 不支持年和月组成部分（`T` 之前的 `Y`、`M`），因为它们在秒中的长度不固定。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 将持续时间加到当前时间

通过将传感器提供的持续时间加到 [`now`](/home-assistant/template-functions/now/) 来计算事件何时结束。

```jinja
{{ now() + as_timedelta("PT2H30M") }}
```

输出（`datetime`）：`2024-03-15 17:00:00.123456+01:00`

### 从持续时间获取总秒数

将 ISO 8601 持续时间字符串转换为总秒数，以便用于数值比较。

```jinja
{{ as_timedelta("PT1H30M").total_seconds() | int }}
```

输出（`integer`）：`5400`

### 检查剩余持续时间是否较短

通过将持续时间与阈值进行比较，判断计时器或倒计时是否即将结束。

```jinja
{{
  as_timedelta(states("sensor.washer_remaining"))
  < as_timedelta("PT10M")
}}
```

输出（`boolean`）：`true`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [创建时间长度：timedelta](/home-assistant/template-functions/timedelta/) - 根据数值时间组件创建 timedelta 对象。




- [人类可读的时长：timedelta_string](/home-assistant/template-functions/timedelta_string/) - 返回 timedelta 时长的人类可读字符串表示。




- [当前本地日期和时间：now](/home-assistant/template-functions/now/) - 返回您所在本地时区的当前日期和时间。




- [转换为日期时间：as_datetime](/home-assistant/template-functions/as_datetime/) - 将字符串或时间戳转换为日期时间对象。




- [转换为 UNIX 时间戳：as_timestamp](/home-assistant/template-functions/as_timestamp/) - 将日期时间对象或字符串转换为 UNIX 时间戳。
