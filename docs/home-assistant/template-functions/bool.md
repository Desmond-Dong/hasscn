---
title: 转换为布尔值：bool
function_name: bool
description: 将值转换为布尔值（true/false），并可在转换失败时提供可选的默认值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: type
return_type: boolean
limited: true
since: 2022.10
related_functions:
  - iif
  - is_number
  - int
  - float
search: false
---

# 转换为布尔值：bool

`bool` 模板函数将值转换为布尔值（`true` 或 `false`）。它能识别常见的真值，例如 `true`、`yes`、`on`、`enable` 和 `1`，以及假值，例如 `false`、`no`、`off`、`disable` 和 `0`。如果该值无法被识别为其中任何一种，`bool` 会引发错误。如果你提供了默认值，它会返回该默认值。

当你处理以字符串形式表示开/关或是/否值的 实体 状态或属性时，这很有用。例如，某些 传感器 将其状态报告为 `on` 或 `off`，你可能需要将其转换为真正的布尔值，以便在条件或计算中使用。`bool` 函数能理解 Home Assistant 中出现的所有常见 true 和 false 表示形式。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ bool("yes") }}
```

输出（`boolean`）：`true`

**作为过滤器**

```jinja
{{ "off" | bool }}
```

输出（`boolean`）：`false`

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
bool(
    value: Any,
    default: Any,
) -> bool | Any
```

### 函数参数

可以向此函数提供以下参数。

- **`value`**（`any`，必需）：要转换为布尔值的值。可识别 `true`/`false`、`yes`/`no`、`on`/`off`、`enable`/`disable`、`1`/`0`。数字和布尔值也可以使用。其他值会引发错误，除非提供了默认值。
- **`default`**（`any`，可选）：转换失败时要返回的值，例如 `false`。如果你省略 `default` 且转换失败，`bool` 会引发错误，模板也会失败。

## 可识别的值

该函数和过滤器会将以下值转换为 `true`：`true`、`yes`、`on`、`enable`、`1`。

它会将以下值转换为 `false`：`false`、`no`、`off`、`disable`、`0`。

所有文本比较都不区分大小写，因此 `True`、`TRUE` 和 `true` 都可以使用。文本开头或结尾的空格会被忽略。

## 使用默认值

如果输入可能是意外的值，请提供默认值以防止错误。

**使用默认值的未识别值**

```jinja
{{ bool("maybe", default=false) }}
```

输出（`boolean`）：`false`

## 须知

- 只有特定的词会被识别为布尔值。`"unavailable"` 或 `"unknown"` 不会被识别，因此在读取传感器状态时请传入默认值。
- 比较不区分大小写，因此 `"YES"`、`"Yes"` 和 `"yes"` 都会转换为 `true`。
- 除 `0` 以外的任何数字都会转换为 `true`，包括像 `0.5` 这样的小数。数字 `0` 会转换为 `false`。
- 布尔值 `true` 和 `false` 会原样返回。
- 其他值（例如 `none`）会引发错误，除非你传入默认值。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 转换状态以便在条件中使用

检查类似开关的传感器是否报告真值。

```jinja
{% if states("sensor.night_mode") | bool(false) %}
  Night mode is active
{% else %}
  Normal mode
{% endif %}
```

输出（`string`）：`Night mode is active`

### 与 iif 一起用于显示文本

将 `bool` 与 [`iif`](/home-assistant/template-functions/iif/) 结合使用，将状态转换为便于阅读的标签。

```jinja
{{
  states("input_boolean.guest_mode") | bool(false)
  | iif("Guests expected", "No guests")
}}
```

输出（`string`）：`Guests expected`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [立即 if（三元表达式）：iif](/home-assistant/template-functions/iif/) - 在单个表达式中实现基本 if/else 逻辑的简写方式。




- [测试值是否为数字：is_number](/home-assistant/template-functions/is_number/) - 测试某个值是否可以转换为有限数字。




- [转换为整数：int](/home-assistant/template-functions/int/) - 将值转换为整数，转换失败时可返回可选的默认值。




- [转换为浮点数：float](/home-assistant/template-functions/float/) - 将值转换为浮点数，转换失败时可返回可选的默认值。
