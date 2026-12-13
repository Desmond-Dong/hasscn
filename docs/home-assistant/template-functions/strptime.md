---
title: 解析时间字符串：strptime
function_name: strptime
description: 按指定格式将时间字符串解析为 datetime 对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: datetime
return_type: datetime
limited: true
since: 0.7
related_functions:
  - as_datetime
  - as_timestamp
  - now
  - timestamp_custom
search: false
---

# 解析时间字符串：strptime

`strptime` 模板函数根据你指定的格式解析日期/时间字符串，并返回一个 datetime 对象。给它一个类似 "15/03/2024 14:30" 的字符串，以及与之匹配的格式 "%d/%m/%Y %H:%M"，它就会把文本转换成可以使用的 datetime 对象。

虽然 [`as_datetime`](/home-assistant/template-functions/as_datetime/) 可以自动处理 ISO 8601 格式的字符串，但许多 传感器 和外部数据源提供的日期格式并不标准。天气服务可能返回 "March 15, 2024"，日历集成（integration）可能给你 "15/03/2024"，或者自定义传感器可能报告 "2024.03.15 14:30"。`strptime` 让你通过准确告知字符串的结构来解析任何日期格式。格式代码遵循 Python 的 strftime/strptime 约定。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ strptime("15/03/2024 14:30", "%d/%m/%Y %H:%M") }}
```

输出（`datetime`）：`2024-03-15 14:30:00`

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
strptime(
    string: str,
    fmt: str,
    default: Any,
) -> datetime | Any
```

### 函数参数

以下参数可以提供给此函数。

- **`string`**（`string`，必需）：要解析的日期/时间字符串。
- **`fmt`**（`string`，必需）：描述日期/时间字符串结构的格式字符串。使用 Python 的 strftime 格式代码，例如 `%Y`（年）、`%m`（月）、`%d`（日）、`%H`（小时）、`%M`（分钟）、`%S`（秒）。
- **`default`**（`any`，可选）：当文本无法用给定格式解析时返回的值，例如 `"unknown"`。如果省略 `default` 且文本无法解析，`strptime` 会抛出错误，模板将失败。

## 常用格式代码

以下是最常用的格式代码及其含义：

- `%Y`：四位年份（例如，`2024`）
- `%m`：补零的月份（例如，`03`）
- `%d`：补零的日期（例如，`15`）
- `%H`：24 小时制的小时（例如，`14`）
- `%M`：分钟（例如，`30`）
- `%S`：秒（例如，`00`）
- `%B`：完整的月份名称（例如，`March`）
- `%A`：完整的星期名称（例如，`Friday`）
- `%I`：12 小时制的小时（例如，`02`）
- `%p`：AM 或 PM

## 使用默认值

如果字符串可能不符合预期的格式，请提供默认值以避免错误。

```jinja
{{ strptime("invalid", "%Y-%m-%d", default="unknown") }}
```

输出（`string`）：`unknown`

## 需要知道的事

- 返回的 datetime 不附带时区，除非格式字符串中包含时区（例如，使用 `%z`）。请将其与另一个无时区的 datetime 比较，或在与 [`now`](/home-assistant/template-functions/now/) 比较之前添加时区。
- 缺失的组成部分默认为其最小值。只解析时间的格式会给你一个 `1900-01-01` 的 datetime。
- 格式字符串必须与输入完全匹配。多余的空格、不同的分隔符或月份名称大小写不匹配都会导致解析失败。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 解析包含月份名称的日期

解析使用完整月份名称的日期字符串。

```jinja
{{ strptime("March 15, 2024", "%B %d, %Y") }}
```

输出（`datetime`）：`2024-03-15 00:00:00`

### 解析 12 小时制时间格式

解析使用 AM/PM 表示法的时间。

```jinja
{{ strptime("2:30 PM", "%I:%M %p") }}
```

输出（`datetime`）：`1900-01-01 14:30:00`

### 解析并与 now 比较

解析来自传感器的日期字符串，并检查它是否已过去。

```jinja
{% set event_date = strptime(states("sensor.next_event"), "%Y-%m-%d %H:%M") %}
{{ event_date < now().replace(tzinfo=none) }}
```

输出（`boolean`）：`false`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [转换为日期时间：as_datetime](/home-assistant/template-functions/as_datetime/) - 将字符串或时间戳转换为日期时间对象。




- [转换为 UNIX 时间戳：as_timestamp](/home-assistant/template-functions/as_timestamp/) - 将日期时间对象或字符串转换为 UNIX 时间戳。




- [当前本地日期和时间：now](/home-assistant/template-functions/now/) - 返回您所在本地时区的当前日期和时间。




- [使用自定义格式格式化时间戳：timestamp_custom](/home-assistant/template-functions/timestamp_custom/) - 使用自定义格式将 UNIX 时间戳格式化为字符串。
