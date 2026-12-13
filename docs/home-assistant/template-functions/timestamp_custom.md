---
title: 使用自定义格式格式化时间戳：timestamp_custom
function_name: timestamp_custom
description: 使用自定义格式将 UNIX 时间戳格式化为字符串。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: datetime
return_type: string
limited: true
since: 0.7
related_functions:
  - timestamp_local
  - timestamp_utc
  - as_timestamp
  - strptime
search: false
---

# 使用自定义格式格式化时间戳：timestamp_custom

`timestamp_custom` 过滤器使用您指定的格式模式，将 UNIX 时间戳格式化为人类可读的字符串。给它一个时间戳和一个格式字符串（如 "%H:%M" 或 "%Y-%m-%d"），它就会返回格式化后的日期和时间。

每当您有一个 UNIX 时间戳（自 1970 年 1 月 1 日以来的秒数）并希望以特定格式显示时，这都非常有用。许多传感器以属性的形式公开时间戳，外部 API 也经常以 UNIX 时间戳的形式返回时间。使用 `timestamp_custom`，您可以将这些数字转换为您所需格式的可读日期和时间。默认情况下，时间戳会被转换为您所在的本地时区，但您可以将第二个参数设置为 `false` 以保持其为 UTC 时间。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

示例使用的时区为 UTC+1。

**作为过滤器**

```jinja
{{ 1710510600 | timestamp_custom("%H:%M") }}
```

输出（`string`）：`14:50`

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
value | timestamp_custom(
    date_format: str = "%Y-%m-%d %H:%M:%S",
    local: bool = True,
    default: Any,
) -> str | Any
```

### 函数参数

以下参数可以提供给此过滤器。

- **`date_format`**（`string`，可选，默认 `"%Y-%m-%d %H:%M:%S"`）：描述所需输出格式的格式字符串。使用 Python 的 strftime 格式代码，例如 `%Y`（年）、`%m`（月）、`%d`（日）、`%H`（小时）、`%M`（分钟）、`%S`（秒）。
- **`local`**（`boolean`，可选，默认 `true`）：是否在格式化之前将时间戳转换为本地时区。设置为 `false` 则以 UTC 格式化。
- **`default`**（`any`，可选）：格式化失败时返回的值，例如 `"unknown"`。如果省略 `default` 且格式化失败，`timestamp_custom` 会引发错误，模板将失败。

## 以 UTC 格式化

默认情况下，`timestamp_custom` 会将时间戳转换为您所在的本地时区。将 `false` 作为第二个参数传入，则以 UTC 格式化。

```jinja
{{ 1710510600 | timestamp_custom("%H:%M", false) }}
```

输出（`string`）：`13:50`

## 常用格式模式

以下是一些涵盖您最常用格式的模式：

- `%Y-%m-%d` 生成 `2024-03-15`
- `%H:%M` 生成 `14:30`
- `%H:%M:%S` 生成 `14:30:00`
- `%d/%m/%Y` 生成 `15/03/2024`
- `%A, %B %d` 生成 `Friday, March 15`
- `%I:%M %p` 生成 `02:30 PM`

## 需要了解的事项

- 输入必须是 UNIX 时间戳（秒数）。请先通过 [`as_timestamp`](/home-assistant/template-functions/as_timestamp/) 转换 datetime 对象。
- 默认情况下，时间戳会转换为您 Home Assistant 的时区。将 `false` 作为第二个参数传入，则以 UTC 格式化。
- 输入必须是数字，而不是文本。数字字符串（如 `"1700000000"`) 也会失败。请先使用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 转换状态。
- 如果没有 `default`，当输入不是数字时，过滤器会引发错误。提供一个默认值可以避免模板在传感器不可用时出错。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 格式化最后更改时间

使用 [`as_timestamp`](/home-assistant/template-functions/as_timestamp/) 将实体的最后更改时间转换为 UNIX 时间戳，然后进行格式化。

```jinja
{{
  as_timestamp(states.sensor.temperature.last_changed)
  | timestamp_custom("%H:%M")
}}
```

输出（`string`）：`14:30`

### 显示完整的日期和时间

将时间戳格式化为完整的、人类可读的日期和时间字符串。

```jinja
{{ as_timestamp(now()) | timestamp_custom("%A, %B %d at %H:%M") }}
```

输出（`string`）：`Friday, March 15 at 14:30`

### 使用默认值

如果传感器可能提供无效的时间戳，请使用默认值以避免错误。`float(none)` 会将无效状态转换为 `none`，从而使用默认值。

```jinja
{{
  states("sensor.last_event") | float(none)
  | timestamp_custom("%Y-%m-%d", default="unknown")
}}
```

输出（`string`）：`unknown`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [将时间戳格式化为本地时间：timestamp_local](/home-assistant/template-functions/timestamp_local/) - 将 UNIX 时间戳格式化为本地日期时间字符串。




- [将时间戳格式化为 UTC 时间：timestamp_utc](/home-assistant/template-functions/timestamp_utc/) - 将 UNIX 时间戳格式化为 UTC 日期时间字符串。




- [转换为 UNIX 时间戳：as_timestamp](/home-assistant/template-functions/as_timestamp/) - 将日期时间对象或字符串转换为 UNIX 时间戳。




- [解析时间字符串：strptime](/home-assistant/template-functions/strptime/) - 按指定格式将时间字符串解析为 datetime 对象。
