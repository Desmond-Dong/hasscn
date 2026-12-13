---
title: 获取值的类型：typeof
function_name: typeof
description: 以字符串形式返回值的类型名称。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: type
return_type: string
limited: true
since: 2023.4
related_functions:
  - is_number
  - float
  - int
  - bool
search: false
---

# 获取值的类型：typeof

`typeof` 模板函数以字符串形式返回值的类型名称。它会告诉你正在处理的数据类型，例如 `str`、`int`、`float`、`list`、`dict` 或 `bool`。这是该值的 Python 类名。

这主要用于调试 模板。当模板的行为不符合预期时，通常是因为值的类型与你假设的不同。例如，你可能认为传感器值是数字，但实际上它是字符串。或者你期望是列表的属性实际上是 `None`。使用 `typeof` 可以让你在运行时检查实际的类型，从而弄清楚发生了什么，并编写正确的转换或比较。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ typeof(42) }}
```

输出（`string`）：`int`

**作为过滤器**

```jinja
{{ states("sensor.temperature") | typeof }}
```

输出（`string`）：`str`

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
typeof(
    value: Any,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`any`，必需）：要返回其类型名称的值。以字符串形式返回 Python 类名。

## 常见类型名称

以下是你最常遇到的类型名称：

- `str` 表示文本（例如，`hello` 或 `states("...")` 的结果）
- `int` 表示整数（例如，`42` 或 `states("...") | int`）
- `float` 表示小数（例如，`21.5` 或 `states("...") | float`）
- `bool` 表示 `true` 或 `false`
- `list` 表示值列表（例如，`[1, 2, 3]`）
- `dict` 表示映射（例如，`{"a": 1}`）
- `NoneType` 表示 `None`

## 注意事项

- 结果是 Python 类名，例如 `str`、`int` 或 `NoneType`。它们不是 Jinja 或 YAML 的类型名称。
- 所有实体（entity）状态都是 `str`，无论它们看起来像什么。返回 `21.5` 的温度传感器在转换之前仍然报告为 `str`。
- 主要用于调试。在生产模板中，建议使用类型测试（如 `is number`）或转换函数（如 [`float`](/home-assistant/template-functions/float/)）。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 调试传感器状态类型

检查状态值的类型。由于所有实体状态都是字符串，这确认了在进行数学运算之前需要进行类型转换。

```jinja
State type: {{ states("sensor.temperature") | typeof }}
After float: {{ (states("sensor.temperature") | float) | typeof }}
```

输出（`string`）：

```text
State type: str
After float: float
```

### 检查属性的类型

实体 属性可以是各种类型。使用 `typeof` 来检查你正在处理的内容。

```jinja
{{ state_attr("climate.living_room", "hvac_modes") | typeof }}
```

输出（`string`）：`list`

### 基于类型的条件逻辑

在 模板 中以不同方式处理不同的类型。

```jinja
{% set val = state_attr("sensor.data", "reading") %}
{% if val | typeof == "list" %}
  Got {{ val | length }} items
{% else %}
  Single value: {{ val }}
{% endif %}
```

输出（`string`）：`Got 3 items`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [测试值是否为数字：is_number](/home-assistant/template-functions/is_number/) - 测试某个值是否可以转换为有限数字。




- [转换为浮点数：float](/home-assistant/template-functions/float/) - 将值转换为浮点数，转换失败时可返回可选的默认值。




- [转换为整数：int](/home-assistant/template-functions/int/) - 将值转换为整数，转换失败时可返回可选的默认值。




- [转换为布尔值：bool](/home-assistant/template-functions/bool/) - 将值转换为布尔值（true/false），并可在转换失败时提供可选的默认值。
