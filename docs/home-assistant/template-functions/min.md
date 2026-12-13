---
title: 最小值：min
function_name: min
description: 返回一组值中的最小值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: math
return_type: any
limited: true
since: 0.117
related_functions:
  - max
  - average
  - median
  - clamp
  - expand
search: false
---

# 最小值：min

`min` 模板函数返回一个集合中的最小值。`min` 过滤器来自 Jinja。Home Assistant 添加了一个包装此过滤器的 `min` 函数。使用该函数时，您可以将值作为列表或作为多个独立参数传入。

当您需要在多个 传感器 中找出最低读数时，这非常有用。例如，您可能想找出家中最冷的房间、所有 设备 中最低的电池电量，或一组读数中的最小能耗。您还可以将它与 [`expand`](/home-assistant/template-functions/expand/) 结合使用来处理实体（entity）组。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ min(21.5, 22.0, 19.8) }}
```

输出（`float`）：`19.8`

**作为过滤器**

```jinja
{{ [21.5, 22.0, 19.8] | min }}
```

输出（`float`）：`19.8`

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
min(
    *args: list | float,
    case_sensitive: bool = False,
    attribute: str | int | None = None,
) -> Any
```

### 函数参数

以下参数可以提供给此函数或过滤器。

- **`values`**（`list`，必需）：要查找最小值的数值。可以是列表或多个独立参数。
- **`case_sensitive`**（`boolean`，可选，默认 `false`）：比较文本时是否区分大小写。默认情况下，大写和小写字母视为相同。
- **`attribute`**（`string`，可选）：当值为对象或字典时要比较的属性。支持点号表示法（例如 `attributes.brightness`）。

## 了解更多

- 只有一个参数时，该参数必须是列表或其他可迭代对象。有两个或更多参数时，`min` 直接比较这些参数。
- 结果与各项的类型相同。例如，数字列表返回一个数字。
- 空列表返回未定义的值。输出为空，并且 Home Assistant 会记录一条警告。不带参数调用 `min()` 会引发错误。
- 字符串按文本比较，而不是按数字比较。例如，`min("9", "21")` 返回 `"21"`。请先使用 [`float`](/home-assistant/template-functions/float/) 转换状态字符串。
- 文本比较默认忽略大小写。设置 `case_sensitive=true` 可将大写和小写字母视为不同。
- 在输入中混合字符串和数字会引发错误。请先使用 [`float`](/home-assistant/template-functions/float/) 转换状态字符串。
- 您可以在 [`map`](/home-assistant/template-functions/map/) 之后直接将 `min` 用作过滤器。无需先添加 [`| list`](/home-assistant/template-functions/list/)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 最小传感器值

找出多个房间中的最低温度。

```jinja
{{
  min(
    states("sensor.living_room_temperature") | float,
    states("sensor.bedroom_temperature") | float,
    states("sensor.kitchen_temperature") | float
  )
}}
```

输出（`float`）：`19.8`

### 列表中的最小值

直接将列表传给函数。

```jinja
{{ min([21.5, 22.0, 19.8]) }}
```

输出（`float`）：`19.8`

### 实体组中的最小值

如果您有一个传感器 组，可以展开该组并找出最小值。

```jinja
{{
  expand("sensor.indoor_temperatures")
  | map(attribute="state")
  | map("float")
  | min
}}
```

输出（`float`）：`19.8`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [最大值：max](/home-assistant/template-functions/max/) - 返回一组值中的最大值。




- [平均值（算术平均）：average](/home-assistant/template-functions/average/) - 计算一组数值的算术平均值。




- [统计中位数：median](/home-assistant/template-functions/median/) - 计算一组数值的统计中位数（中间值）。




- [将数值限制（钳制）在范围内：clamp](/home-assistant/template-functions/clamp/) - 将数值限制在最小值和最大值之间。




- [将组展开为实体：expand](/home-assistant/template-functions/expand/) - 将组和地理位置区域展开为单个实体状态对象的列表。
