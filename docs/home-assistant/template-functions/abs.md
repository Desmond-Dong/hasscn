---
title: 绝对值：abs
function_name: abs
description: 返回一个数字的绝对值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: math
return_type: number
limited: true
since: 0.7
related_functions:
  - round
  - float
  - int
  - clamp
search: false
---

# 绝对值：abs

`abs` 过滤器返回一个数字的绝对值，即该数字到零的距离，与正负号无关。负数会变为正数，而正数和零保持不变。
当你只关心差异的大小而不关心方向时，这非常有用。例如，在计算温度与目标值相差多少时，绝对值能告诉你偏差的大小，而无论实际温度是高于还是低于目标值。它也适用于计算两个 传感器 读数之间的差值，因为读数的顺序可能不确定。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ -5 | abs }}
```

输出（`integer`）：`5`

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
value | abs() -> number
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`float`，必需）：要获取绝对值的数字。负值会变为正值，正值保持不变。

## 浮点数的绝对值

该过滤器既适用于整数，也适用于浮点数。

```jinja
{{ -21.5 | abs }}
```

输出（`float`）：`21.5`

## 需要知道的事项

- 当值不是数字时会引发错误，因此如果你处理的是状态字符串，请先使用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 进行转换。
- 适用于整数和浮点数，并保留原始数字类型。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 计算温度偏差

计算当前温度与目标值相差多少，无论方向如何。

```jinja
{% set current = states("sensor.temperature") | float(0) %}
{% set target = 22.0 %}
{{ (current - target) | abs | round(1) }} degrees from target
```

输出（`string`）：`1.5 degrees from target`

### 计算两个传感器之间的差值

计算两个 传感器 读数之间的绝对差值。

```jinja
{% set indoor = states("sensor.indoor_temp") | float(0) %}
{% set outdoor = states("sensor.outdoor_temp") | float(0) %}
Difference: {{ (indoor - outdoor) | abs | round(1) }} degrees
```

输出（`string`）：`Difference: 8.3 degrees`

### 在自动化条件中使用

仅当功耗变化超过阈值时才触发，无论方向如何。

```yaml
condition:
  - condition: template
    value_template: >
      {{
        (states("sensor.power_now") | float(0)
        - states("sensor.power_previous") | float(0))
        | abs > 500
      }}
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [对数字进行四舍五入：round](/home-assistant/template-functions/round/) - 使用多种舍入方法将数值四舍五入到指定的小数位数。




- [转换为浮点数：float](/home-assistant/template-functions/float/) - 将值转换为浮点数，转换失败时可返回可选的默认值。




- [转换为整数：int](/home-assistant/template-functions/int/) - 将值转换为整数，转换失败时可返回可选的默认值。




- [将数值限制（钳制）在范围内：clamp](/home-assistant/template-functions/clamp/) - 将数值限制在最小值和最大值之间。
