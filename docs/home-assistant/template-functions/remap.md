---
title: 在范围之间重新映射数值：remap
function_name: remap
description: 将一个数值从一个数字范围重新映射到另一个范围，支持可选的步进和边界处理。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: 2025.5
related_functions:
  - clamp
  - wrap
search: false
---

# 在范围之间重新映射数值：remap

`remap` 模板函数将一个值从一个数字范围映射到另一个范围。给它一个值及其原始范围，再加上目标范围，它就会返回按比例映射的结果。例如，0-100 范围内的值 50 会映射到 0-255 范围内的 127.5。

每当您需要将传感器读数从一个刻度转换为另一个刻度时，这都非常有用。例如，您可以将 0-100% 的亮度值重新映射到灯具所期望的 0-255 范围，将温度从一个单位范围转换为另一个单位范围，或者将 0-1023 的模拟传感器读数映射为有意义的百分比。可选的 `steps` 和 `edges` 参数让您可以对量化和越界行为进行细粒度控制。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ remap(50, 0, 100, 0, 255) }}
```

输出（`float`）：`127.5`

**作为过滤器**

```jinja
{{ 50 | remap(0, 100, 0, 255) }}
```

输出（`float`）：`127.5`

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
remap(
    value: Any,
    in_min: Any,
    in_max: Any,
    out_min: Any,
    out_max: Any,
    *,
    steps: int = 0,
    edges: str = "none",
) -> float
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`float`，必需）：要重新映射的值。必须是数字。
- **`in_min`**（`float`，必需）：输入范围的最小值。必须是数字。
- **`in_max`**（`float`，必需）：输入范围的最大值。必须是数字。
- **`out_min`**（`float`，必需）：输出范围的最小值。必须是数字。
- **`out_max`**（`float`，必需）：输出范围的最大值。必须是数字。
- **`steps`**（`integer`，可选）：如果大于 0，则将输出量化为指定数量的离散步数。例如，`steps=4` 将输出范围划分为 4 个相等的区间。默认为 0（连续输出）。
- **`edges`**（`string`，可选）：控制如何处理超出输入范围的输入值。接受以下四个选项之一：`none`（默认）不进行特殊处理，允许将超出范围的值线性外推到输出范围。`clamp` 在映射之前将超出范围的输入值限制到最近的边界。`wrap` 将超出范围的输入值在输入范围内循环折返。`mirror` 将超出范围的输入值反射回输入范围。

## 边界处理选项

`edges` 参数决定当输入值超出输入范围时会发生什么。

- **`none`**（默认）：超出输入范围的值会被线性外推。0-100 输入范围中的值 120 会按比例映射到超出输出范围的位置。
- **`clamp`**：在映射之前将值限制到输入范围的边界。0-100 输入范围中的值 120 会被视为 100。
- **`wrap`**：值循环折返。0-100 输入范围中的值 120 在映射之前会折返为 20。
- **`mirror`**：值被反射回范围内。0-100 输入范围中的值 120 在映射之前会镜像为 80。

```jinja
{{ remap(120, 0, 100, 0, 255, edges="clamp") }}
```

输出（`float`）：`255.0`

## 使用 steps 进行量化输出

`steps` 参数将输出划分为离散的区间。当您需要结果对齐到特定级别而不是连续值时，这非常有用。

```jinja
{{ remap(33, 0, 100, 0, 255, steps=4) }}
```

输出（`float`）：`63.75`

## 需要了解的事项

- 默认情况下，超出范围的输入会被外推到输出范围之外。传入 `edges="clamp"` 可将结果限制在输出范围内。
- 输出范围可以反向设置，这会产生反转的映射。
- 使用 `steps` 时，输出会被量化为离散区间，这对于调光步进或离散的传感器级别非常有用。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 将传感器百分比重新映射为亮度

将 0-100% 的传感器值转换为灯具所期望的 0-255 亮度范围。

```jinja
{{
  remap(
    states("sensor.ambient_light_pct") | float,
    0, 100, 0, 255
  )
}}
```

输出（`float`）：`127.5`

### 使用 wrap 边界处理进行重新映射

将超出范围的值循环折返。这可以使输出平滑地循环。

```jinja
{{ remap(450, 0, 360, 0, 100, edges="wrap") }}
```

输出（`float`）：`25.0`

### 使用 mirror 边界处理进行重新映射

将超出范围的值反射回范围内，产生乒乓效果。

```jinja
{{ remap(120, 0, 100, 0, 255, edges="mirror") }}
```

输出（`float`）：`204.0`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [将数值限制（钳制）在范围内：clamp](/home-assistant/template-functions/clamp/) - 将数值限制在最小值和最大值之间。




- [循环折返数值：wrap](/home-assistant/template-functions/wrap/) - 在给定范围内对数值进行循环折返。
