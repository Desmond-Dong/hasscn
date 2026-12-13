---
title: 为数值添加：add
function_name: add
description: 将指定的数值加到一个数值上，如果转换失败可返回可选的默认值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: type
return_type: float
limited: true
since: 2023.1
related_functions:
  - multiply
  - float
  - int
  - round
search: false
---

# 为数值添加：add

`add` 过滤器将一个值转换为浮点数（float），并将指定的数值加到它上面。如果该值无法转换为数字，它会返回你提供的默认值，而不是抛出错误。

这是对 传感器 值进行算术运算的便捷简写方式。你无需先转换为浮点数再相加，而是可以在一步中完成。当你需要对读数应用固定偏移量时，它尤其有用，例如根据校准值调整温度传感器、为计算出的价格添加基础费用，或平移时间值。关于乘法，请参阅 [`multiply`](/home-assistant/template-functions/multiply/)。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ states("sensor.temperature") | add(2.5) }}
```

输出（`float`）：`24.0`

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
add(
    value: Any,
    amount: float,
    default: Any,
) -> float | Any
```

### 函数参数

可以为该过滤器提供以下参数。

- **`value`**（`any`，必需）：要转换为浮点数并加数的值。必须是数字或可以转换为浮点数的字符串。
- **`amount`**（`float`，必需）：要加到该值上的数值。可以为负数以进行减法。
- **`default`**（`any`，可选）：转换失败时返回的值，例如 `0`。如果省略 `default` 且转换失败，`add` 会抛出错误并导致模板失败。

## 减去数值

要进行减法，请传入负数。

**从一个值中减去 5**

```jinja
{{ states("sensor.temperature") | add(-5) }}
```

输出（`float`）：`16.5`

## 使用默认值

如果传感器可能不可用，请提供默认值以防止错误。

**使用默认值的安全加法**

```jinja
{{ states("sensor.temperature") | add(2.5, default=0) }}
```

输出（`float`）：`24.0`

## 需要知道的事

- 没有减法过滤器。请传入负数来进行减法。
- 结果始终是浮点数，即使两个输入都是整数。
- 不提供默认值时，非数字输入会抛出错误。在处理状态值时，请始终传入默认值。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 应用校准偏移量

使用已知的偏移量修正温度传感器读数。

**应用 -1.2 度的校准偏移量**

```jinja
{{ states("sensor.outdoor_temperature") | add(-1.2) | round(1) }}
```

输出（`float`）：`17.1`

### 计算包含基础费用的总额

为计算出的用量费用添加固定的基础费用。

**包含基础费用的能源成本**

```jinja
{{
  (states("sensor.energy_today") | float(0) * 0.25)
  | add(5.0) | round(2)
}}
```

输出（`float`）：`8.47`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [数值相乘：multiply](/home-assistant/template-functions/multiply/) - 将数值乘以指定的量，转换失败时可返回可选的默认值。




- [转换为浮点数：float](/home-assistant/template-functions/float/) - 将值转换为浮点数，转换失败时可返回可选的默认值。




- [转换为整数：int](/home-assistant/template-functions/int/) - 将值转换为整数，转换失败时可返回可选的默认值。




- [对数字进行四舍五入：round](/home-assistant/template-functions/round/) - 使用多种舍入方法将数值四舍五入到指定的小数位数。
