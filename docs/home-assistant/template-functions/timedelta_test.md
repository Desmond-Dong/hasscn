---
title: 'Test if timedelta: timedelta'
function_name: timedelta
description: 测试某个值是否为 timedelta。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - test
category: type
return_type: boolean
limited: true
since: 2026.12
related_functions:
  - timedelta
  - as_timedelta
  - timedelta_string
  - typeof
search: false
---

# Test if timedelta: timedelta

`timedelta` 测试用于检查某个值是否为 timedelta 对象，即一段持续时间，例如 1 小时 30 分钟。对于 timedelta 对象，它返回 `true`；对于其他所有内容，包括像 `"PT10M"` 这样的 ISO 8601 持续时间字符串以及秒数，它都返回 `false`。

当某个值可能是一段持续时间，也可能是其他内容时，这个测试就很有用，例如 [`as_timedelta`](/home-assistant/template-functions/as_timedelta/) 的结果——它对无效输入会返回 `None`。先检查类型可以让你在进行持续时间运算或格式化时避免模板错误。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为测试**

```jinja
{% if timedelta(hours=1) is timedelta %}
  It is a timedelta
{% endif %}
```

输出（`string`）：`It is a timedelta`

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
timedelta(
    value: Any,
) -> bool
```

### 函数参数

此测试可以接受以下参数。

- **`value`**（`any`，必需）：要测试的值。如果该值是 timedelta，则返回 `true`。

## 良好实践

- 只有真正的 timedelta 对象才能通过测试。像 `"PT10M"` 这样的字符串、数字以及日期时间都不能。
- 要转换 ISO 8601 持续时间字符串，请先使用 [`as_timedelta`](/home-assistant/template-functions/as_timedelta/)。
- 两个日期时间相减会得到一个 timedelta。
- 不带 `is` 的 `timedelta()` 是用于创建持续时间的函数。参见 [`timedelta`](/home-assistant/template-functions/timedelta/)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 将持续时间与其他值区分开

检查某个值是否为 timedelta。

```jinja
{{ timedelta(hours=1) is timedelta }}
{{ "PT10M" is timedelta }}
{{ as_timedelta("PT10M") is timedelta }}
{{ now() is timedelta }}
```

输出（`boolean`）：

```text
true
false
true
false
```

### 在格式化持续时间之前进行防护

`as_timedelta` 对无效输入会返回 `None`，因此请先检查类型。

```jinja
{% set duration = as_timedelta("PT90M") %}
{% if duration is timedelta %}
  {{ duration | timedelta_string(precision=2) }}
{% endif %}
```

输出（`string`）：`1 hour 30 minutes`

### 统计混合列表中的持续时间数量

```jinja
{{ [timedelta(hours=1), "PT10M", 5] | select("timedelta") | list | count }}
```

输出（`integer`）：`1`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [创建时间长度：timedelta](/home-assistant/template-functions/timedelta/) - 根据数值时间组件创建 timedelta 对象。




- [解析持续时间字符串：as_timedelta](/home-assistant/template-functions/as_timedelta/) - 将 ISO 8601 持续时间字符串解析为 timedelta 对象。




- [人类可读的时长：timedelta_string](/home-assistant/template-functions/timedelta_string/) - 返回 timedelta 时长的人类可读字符串表示。




- [获取值的类型：typeof](/home-assistant/template-functions/typeof/) - 以字符串形式返回值的类型名称。
