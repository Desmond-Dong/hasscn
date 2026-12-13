---
title: 将宏转换为函数：as_function
function_name: as_function
description: 将模板宏转换为可复用的函数，你可以将其传递给 map、select 和 reject。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: functional
return_type: callable
limited: true
since: 2024.11
related_functions:
  - apply
  - iif
search: false
---

# 将宏转换为函数：as_function

`as_function` 模板函数接收一个模板宏，并将其转换为一个可复用、能产生值的函数。宏本身只能输出文本，这限制了你可以用它的结果做的事情。用 `as_function` 将其包装后，你就能得到一个真正的函数，可以传递给 [`map`](/home-assistant/template-functions/map/)、[`select`](/home-assistant/template-functions/select/)、[`reject`](/home-assistant/template-functions/reject/)，或存储在变量中以供后续使用。

当你编写了一段可复用的逻辑（通常是在宏中），并希望在值列表上运行它，或将其用作自定义测试时，就会用到 `as_function`。对于大多数模板来说，内置的过滤器和函数已经足够了。你包装的宏必须接收一个特殊的 `returns` 参数。在宏内部，调用 `returns(value)` 来表示"这就是函数应当返回的内容"。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{% macro macro_double(value, returns) %}
  {{ returns(value * 2) }}
{% endmacro %}
{{ as_function(macro_double)(5) }}
```

输出（`integer`）：`10`

**作为过滤器**

```jinja
{% macro macro_double(value, returns) %}
  {{ returns(value * 2) }}
{% endmacro %}
{{ macro_double | as_function }}
```

输出（`callable`）：`<function double>`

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
as_function(
    macro: Macro,
) -> Callable
```

### 函数参数

以下参数可以提供给此函数。

- **`macro`**（`any`，必需）：一个接收 `returns` 参数的模板宏。在宏内部，调用 `returns(value)`，传入你希望结果函数返回的任何内容。

## 编写兼容的宏

宏必须接受一个 `returns` 参数。调用 `returns()` 并传入你希望函数产生的值。宏的名称按惯例以 `macro_` 为前缀；该前缀会从结果函数的名称中移除。

**基本用法**

```jinja
{% macro macro_add_ten(value, returns) %}
  {{ returns(value + 10) }}
{% endmacro %}
{% set add_ten = as_function(macro_add_ten) %}
{{ add_ten(5) }}
```

输出（`integer`）：`15`

## 与 map 搭配使用

转换之后，该函数可与 [`map`](/home-assistant/template-functions/map/) 无缝配合来转换列表。

**格式化温度**

```jinja
{% macro macro_format_temp(value, returns) %}
  {{ returns(value | round(1) ~ "°C") }}
{% endmacro %}
{% set format_temp = as_function(macro_format_temp) %}
{{ [21.456, 19.8, 22.123] | map("apply", format_temp) | list }}
```

输出（`list`）：`['21.5°C', '19.8°C', '22.1°C']`

## 须知

- 宏必须包含一个 `returns` 参数，并在结尾调用 `returns(value)`。如果没有该调用，函数将产生 `None`。
- 惯例的 `macro_` 名称前缀会从结果函数中移除，因此 `macro_double` 会变成 `double`。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 用于 select 的自定义过滤器

创建一个用于测试某个值是否在范围内的函数，然后将其与 [`select`](/home-assistant/template-functions/select/) 搭配使用来筛选列表。

```jinja
{% macro macro_in_range(value, low, high, returns) %}
  {{ returns(low <= value <= high) }}
{% endmacro %}
{% set in_range = as_function(macro_in_range) %}
{{ [15, 22, 30, 18, 25] | select("apply", in_range, 20, 26) | list }}
```

输出（`list`）：`[22, 25]`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [动态调用函数：apply](/home-assistant/template-functions/apply/) - 以某个值作为参数调用函数，让你可以把任意函数传入需要过滤器（filter）的地方。




- [立即 if（三元表达式）：iif](/home-assistant/template-functions/iif/) - 在单个表达式中实现基本 if/else 逻辑的简写方式。
