---
title: 平均值（算术平均）：average
function_name: average
description: 计算一组数值的算术平均值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: 2023.4
related_functions:
  - median
  - statistical_mode
  - min
  - max
  - expand
search: false
---

# 平均值（算术平均）：average

`average` 模板函数用于计算一组数值的算术平均值。给它一个数字列表，它就会返回这些数字的平均值。这与将所有数值相加再除以数值个数所得的结果相同，只是你无需自己进行这项计算。

当你拥有多个测量同一指标的 传感器，并希望得到一个单一的合并值时，这个函数就很有用。例如，你的客厅、卧室和厨房里可能都有温度传感器，而你想知道整个住宅的平均温度。或者，你可能想对多个房间的湿度读数求平均值，以决定是否开启除湿机。你也可以用它来平滑波动的传感器读数，或计算一组 设备 的平均能耗。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ average(21.5, 22.0, 19.8) }}
```

输出（`float`）：`21.1`

**作为过滤器**

```jinja
{{ [21.5, 22.0, 19.8] | average }}
```

输出（`float`）：`21.1`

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
average(
    *args: list | float,
    default: Any,
) -> float
```

### 函数参数

以下参数可以提供给此函数。

- **`values`**（`list`，必需）：要求平均值的数值。可以是列表，也可以是多个单独的参数。所有数值都必须是数字。
- **`default`**（`any`，可选）：当计算失败时返回的值，例如 `0`。例如，当列表为空或包含非数字值时，计算就会失败。如果你省略 `default` 且计算失败，`average` 会抛出错误，模板也会失败。

## 使用默认值

如果列表可能为空或包含无效值，请提供一个默认值以避免出错。这可以防止在传感器暂时不可用时你的 模板 中断。

```jinja
{{
  [states("sensor.maybe_broken") | float(none)]
  | reject("none")
  | list
  | average(default=0)
}}
```

输出（`float`）：`0`

## 须知

- 空列表会引发错误，除非你提供一个默认值。
- 所有项目都必须是数字。在求平均值之前，请使用 [`float`](/home-assistant/template-functions/float/) 转换状态字符串。
- 此函数计算的是算术平均值。若要求中间值，请使用 [`median`](/home-assistant/template-functions/median/)；若要求出现次数最多的值，请使用 [`statistical_mode`](/home-assistant/template-functions/statistical_mode/)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 传感器值的平均值

将每个传感器的值作为单独的参数传入，即可计算多个房间的平均温度。

```jinja
{{
  average(
    states("sensor.living_room_temperature") | float,
    states("sensor.bedroom_temperature") | float,
    states("sensor.kitchen_temperature") | float
  )
}}
```

输出（`float`）：`21.4`

### 一组实体的平均值

如果你有一个温度传感器的 组，可以展开该组并在一个表达式中对其所有值求平均值。

```jinja
{{
  expand("sensor.indoor_temperatures")
  | map(attribute="state")
  | map("float")
  | average
}}
```

输出（`float`）：`21.4`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [统计中位数：median](/home-assistant/template-functions/median/) - 计算一组数值的统计中位数（中间值）。




- [统计众数：statistical_mode](/home-assistant/template-functions/statistical_mode/) - 返回一组值中出现频率最高的值。




- [最小值：min](/home-assistant/template-functions/min/) - 返回一组值中的最小值。




- [最大值：max](/home-assistant/template-functions/max/) - 返回一组值中的最大值。




- [将组展开为实体：expand](/home-assistant/template-functions/expand/) - 将组和地理位置区域展开为单个实体状态对象的列表。
