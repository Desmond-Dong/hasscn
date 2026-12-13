---
title: 测试值是否为数字：is_number
function_name: is_number
description: 测试某个值是否可以转换为有限数字。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
  - test
category: type
return_type: boolean
limited: true
since: 2021.12
related_functions:
  - float
  - int
  - has_value
  - typeof
search: false
---

# 测试值是否为数字：is_number

`is_number` 模板函数测试某个值是否可以转换为有效的有限浮点数。如果该值是数字则返回 `true`，否则返回 `false`。像 `infinity` 和 `NaN` 这样的值不被视为数字，会返回 `false`。

这是一项安全检查，在对可能不是数字的值进行数学运算之前，你应该使用它。Home Assistant 中的实体状态随时可能为 `unavailable`、`unknown` 或其他非数字字符串。在未先检查的情况下对这些值进行数学运算会导致错误。通过先用 `is_number` 进行测试，你可以让逻辑分支分别处理数字和非数字的情况。它在 `{% if %}` 块中作为模板测试也同样有用。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ is_number("21.5") }}
```

输出（`boolean`）：`true`

**作为过滤器**

```jinja
{{ states("sensor.temperature") | is_number }}
```

输出（`boolean`）：`true`

**作为测试**

```jinja
{% if states("sensor.temperature") is is_number %}
  It is a number!
{% endif %}
```

输出（`string`）：`It is a number!`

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
is_number(
    value: Any,
) -> bool
```

### 函数参数

可以将以下参数提供给此函数。

- **`value`**（`any`，必需）：要测试的值。如果该值可以转换为有限浮点数，则返回 `true`。对于非数字字符串、`None`、`infinity` 和 `NaN`，返回 `false`。

## 什么算作数字

该函数会尝试将值转换为浮点数。如果转换成功且结果为有限数字（不是 `infinity` 或 `NaN`），则返回 `true`。

**Various inputs**

```jinja
{{ is_number(42) }}
{{ is_number("21.5") }}
{{ is_number("unavailable") }}
{{ is_number("inf") }}
```

输出（`boolean`）：

```text
true
true
false
false
```

## 须知

- 对于 `unavailable`、`unknown`、`infinity` 和 `NaN` 返回 `false`，这能捕获数学运算中常见的不安全情况。
- 布尔值会通过此测试，因为 Python 将 `True` 和 `False` 视为 `1` 和 `0`。
- 像 `"21.5"` 这样的数字字符串会通过。此项检查的是可转换性，而非当前类型。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 保护计算

仅在传感器值确实是数字时才进行数学运算。

```jinja
{% if states("sensor.power_usage") | is_number %}
  {{ states("sensor.power_usage") | float * 0.25 }}
{% else %}
  Sensor is not reporting a number
{% endif %}
```

输出（`string`）：`62.5`

### 将列表筛选为仅含数字的值

在处理多个传感器时，在计算平均值之前，请过滤掉所有未报告数字的项。

```jinja
{{
  ["21.5", "unavailable", "19.8", "unknown"]
  | select("is_number")
  | map("float")
  | list
  | average
}}
```

输出（`float`）：`20.65`

### 在自动化条件中使用

仅在传感器报告有效数字时才继续执行。

```yaml
condition:
  - condition: template
    value_template: >
      {{ states("sensor.wind_speed") | is_number }}
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [转换为浮点数：float](/home-assistant/template-functions/float/) - 将值转换为浮点数，转换失败时可返回可选的默认值。




- [转换为整数：int](/home-assistant/template-functions/int/) - 将值转换为整数，转换失败时可返回可选的默认值。




- [检查实体是否有值：has_value](/home-assistant/template-functions/has_value/) - 测试实体是否存在并具有有效状态（不是 unavailable 或 unknown）。




- [获取值的类型：typeof](/home-assistant/template-functions/typeof/) - 以字符串形式返回值的类型名称。
