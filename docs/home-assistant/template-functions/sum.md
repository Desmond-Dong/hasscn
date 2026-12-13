---
title: 对列表中的值求和：sum
function_name: sum
description: 对列表中的所有值求和，支持可选的属性提取和起始值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: number
limited: true
since: 0.7
related_functions:
  - average
  - min
  - max
  - map
search: false
---

# 对列表中的值求和：sum

`sum` 过滤器会对列表中的所有值求和并返回总和。你可以选择指定一个 `attribute` 来对每个条目的特定属性求和，还可以指定一个 `start` 值作为求和的起始值。

每当你需要对来自传感器或实体的数值进行总计时，这都非常有用。例如，你可能想计算多个电表的总能耗、对所有灯光的亮度值求和，或者统计多个传感器检测到的物品总数。它非常适合在过滤链的末尾使用，即在提取数值并将其转换为数字之后。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ [10, 20, 30] | sum }}
```

输出（`integer`）：`60`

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
sum(
    value: list,
    attribute: str | None = None,
    start: int | float = 0,
) -> int | float
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`list`，必需）：要求和的值列表。条目应为数字。
- **`attribute`**（`string`，可选）：如果提供，将从每个条目中提取此属性并求和。适用于对对象列表中的某个属性求和，而无需单独调用 [`map`](/home-assistant/template-functions/map/)。
- **`start`**（`float`，可选，默认 `0`）：求和的起始值。默认为 `0`。

## 背景知识

- 空列表会返回 `0`（如果你提供了 `start` 值，则返回该值），而不会引发错误。
- 列表中的每个条目都必须是数字。如果状态或属性可能是字符串，请先通过 `map("float")` 或 `map("int")` 进行转换。

## 使用 attribute 求和

与其使用 `map(attribute=...)` 再 followed by `sum`，你可以直接将属性名称传递给 `sum`。

```jinja
{% set items = [{"name": "a", "value": 10}, {"name": "b", "value": 20}] %}
{{ items | sum(attribute="value") }}
```

输出（`integer`）：`30`

## 使用起始值求和

使用 `start` 参数为总和添加一个偏移量。

```jinja
{{ [10, 20, 30] | sum(start=100) }}
```

输出（`integer`）：`160`

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 计算多个电表的总能耗

对多个能量传感器的状态值求和。

```jinja
{{
  expand("sensor.energy_meters")
  | map(attribute="state")
  | map("float")
  | sum
  | round(2)
}}
```

输出（`float`）：`47.83`

### 计算所有已开启灯光的总亮度

对所有活动灯光的亮度属性求和。

```jinja
{{
  expand("light.home_lights")
  | selectattr("state", "eq", "on")
  | map(attribute="attributes.brightness")
  | sum
}}
```

输出（`integer`）：`447`

### 计算每日总费用

将每个传感器的消耗量乘以费率并对结果求和。

**Total energy cost**

```jinja
{% set rate = 0.25 %}
{{
  expand("sensor.energy_meters")
  | map(attribute="state")
  | map("float")
  | sum
  | multiply(rate)
  | round(2)
}}
```

输出（`float`）：`11.96`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [平均值（算术平均）：average](/home-assistant/template-functions/average/) - 计算一组数值的算术平均值。




- [最小值：min](/home-assistant/template-functions/min/) - 返回一组值中的最小值。




- [最大值：max](/home-assistant/template-functions/max/) - 返回一组值中的最大值。




- [转换列表项：map](/home-assistant/template-functions/map/) - 对列表中的每个项目应用过滤器，或从每个项目中提取属性。
