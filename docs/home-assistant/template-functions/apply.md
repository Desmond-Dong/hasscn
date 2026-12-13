---
title: 动态调用函数：apply
function_name: apply
description: 以某个值作为参数调用函数，让你可以把任意函数传入需要过滤器（filter）的地方。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
  - test
category: functional
return_type: any
limited: true
since: 2024.11
related_functions:
  - as_function
  - iif
search: false
---

# 动态调用函数：apply

`apply` 模板函数以某个值作为第一个参数调用另一个函数，并可以传入你提供的额外参数。它让你可以把函数交给通常需要过滤器（filter）或测试（test）的地方，例如 [`map`](/home-assistant/template-functions/map/)、[`select`](/home-assistant/template-functions/select/) 或 [`reject`](/home-assistant/template-functions/reject/)。

当你想对列表中的每一项运行自定义函数（用 [`as_function`](/home-assistant/template-functions/as_function/) 构建的函数）或内置函数时，就可以使用 `apply`。大多数模板并不需要它。当你有一些可复用的逻辑，想应用到多个值上而不必编写完整的 `for` 循环时，它就派上用场了。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ apply(5, float) }}
```

输出（`float`）：`5.0`

**作为过滤器**

```jinja
{{ 5 | apply(float) }}
```

输出（`float`）：`5.0`

**作为测试**

```jinja
{% if "5" is apply(is_number) %}
  It's a number
{% endif %}
```

输出（`string`）：`It's a number`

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
apply(
    value: Any,
    fn: Callable,
    *args: Any,
    **kwargs: Any,
) -> Any
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`any`，必需）：作为第一个参数传递给函数的值（例如，来自传感器的数字，或列表中的一项）。
- **`fn`**（`any`，必需）：要调用的函数。可以是任意内置模板函数、过滤器，或用 [`as_function`](/home-assistant/template-functions/as_function/) 包装的宏（macro）。
- **`args`**（`any`，可选）：在值之后传递给函数的额外位置参数。例如，`apply(5, float, 0)` 会调用 `float(5, 0)`。
- **`kwargs`**（`any`，可选）：传递给函数的额外关键字参数，以 `name=value` 对的形式书写。

## 将 apply 与 map 结合使用

`apply` 与 [`map`](/home-assistant/template-functions/map/) 结合使用时最为有用，可用于转换值列表。你可以把任意函数传给 `map("apply", fn)`，它会对列表中的每一项运行该函数。

**将列表项转换为浮点数**

```jinja
{{ [1, 2, 3] | map("apply", float) | list }}
```

输出（`list`）：`[1.0, 2.0, 3.0]`

## 将 apply 作为测试与 select 结合使用

当作为测试（test）使用时，`apply` 让你可以用任意函数作为谓词来筛选条目。

**筛选出是数字的值**

```jinja
{{ ["3", "abc", "7"] | select("apply", is_number) | list }}
```

输出（`list`）：`["3", "7"]`

## 值得了解的信息

- 额外参数会跟在值之后传递，因此 `apply(5, float, 0)` 会调用 `float(5, 0)`，并将 `0` 用作默认值。
- 适用于内置模板函数、过滤器，以及用 [`as_function`](/home-assistant/template-functions/as_function/) 包装的宏，但不适用于任意的 Python 可调用对象。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 对传感器值应用自定义函数

将 `apply` 与 [`as_function`](/home-assistant/template-functions/as_function/) 结合使用，可以对值列表运行自定义宏。

```jinja
{% macro macro_celsius_to_f(value, returns) %}
  {{ returns(value * 9 / 5 + 32) }}
{% endmacro %}
{% set c_to_f = as_function(macro_celsius_to_f) %}
{{ [0, 20, 100] | map("apply", c_to_f) | list }}
```

输出（`list`）：`[32.0, 68.0, 212.0]`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [将宏转换为函数：as_function](/home-assistant/template-functions/as_function/) - 将模板宏转换为可复用的函数，你可以将其传递给 map、select 和 reject。




- [立即 if（三元表达式）：iif](/home-assistant/template-functions/iif/) - 在单个表达式中实现基本 if/else 逻辑的简写方式。
