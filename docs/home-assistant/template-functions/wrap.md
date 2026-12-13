---
title: 循环折返数值：wrap
function_name: wrap
description: 在给定范围内对数值进行循环折返。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: 2025.4
related_functions:
  - clamp
  - remap
search: false
---

# 循环折返数值：wrap

`wrap` 模板函数会在给定范围内对数值进行循环折返。当数值超过最大值时，会绕回到最小值，反之亦然。最小值是包含的，最大值是不包含的，因此结果始终位于 [min, max) 范围内。

这对于处理角度、一天中的小时数等循环量，或任何应该循环而不是被钳制的数值非常有用。例如，您可以将计算出的航向折返到 0-360 度范围内，或将一天中的小时偏移量保持在 24 小时周期内。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ wrap(370, 0, 360) }}
```

输出（`float`）：`10.0`

**作为过滤器**

```jinja
{{ 370 | wrap(0, 360) }}
```

输出（`float`）：`10.0`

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
wrap(
    value: Any,
    min_value: Any,
    max_value: Any,
) -> float
```

### 函数参数

以下参数可以提供给此函数。

- **`value`**（`float`，必需）：要折返的数值。必须为数字。
- **`min_value`**（`float`，必需）：范围的最小值（包含）。必须为数字。
- **`max_value`**（`float`，必需）：范围的最大值（不包含）。必须为数字且大于 min_value。

## 需要了解的信息

- 即使所有输入都是整数，结果也始终是浮点数（float）。
- 范围是半开区间：包含 `min_value`，不包含 `max_value`。折返一个等于 `max_value` 的值会返回 `min_value`。
- 与 [`clamp`](/home-assistant/template-functions/clamp/) 不同，超出范围的值会循环折返，而不是被固定在最近的边界上。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 折返罗盘航向

将计算出的罗盘航向保持在标准的 0-360 度范围内。

```jinja
{% set heading = states("sensor.wind_direction") | float + 45 %}
{{ wrap(heading, 0, 360) }}
```

输出（`float`）：`35.0`

### 折返负值

低于最小值的数值会从最大值一端绕回。

```jinja
{{ wrap(-10, 0, 360) }}
```

输出（`float`）：`350.0`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [将数值限制（钳制）在范围内：clamp](/home-assistant/template-functions/clamp/) - 将数值限制在最小值和最大值之间。




- [在范围之间重新映射数值：remap](/home-assistant/template-functions/remap/) - 将一个数值从一个数字范围重新映射到另一个范围，支持可选的步进和边界处理。
