---
title: 对数字进行四舍五入：round
function_name: round
description: 使用多种舍入方法将数值四舍五入到指定的小数位数。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: type
return_type: float
limited: true
since: 0.7
related_functions:
  - float
  - int
  - multiply
  - add
search: false
---

# 对数字进行四舍五入：round

`round` 过滤器将数值四舍五入到指定的小数位数。它是 Home Assistant 对标准 `round` 过滤器的重写版本，增加了对 `default` 参数和 `half` 舍入方法的支持。当舍入到零位小数时，它返回整数而不是浮点数。

在仪表盘或通知中显示 传感器 值时，舍入是必不可少的。`21.456789` 的温度在仪表盘上并不实用；`21.5` 要好得多。同样，您可能希望将能源费用四舍五入到两位小数，或者将百分比显示为整数。`round` 过滤器支持四种舍入方法，以覆盖不同的使用场景，从标准舍入到始终向上或向下舍入。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ states("sensor.temperature") | float(0) | round(1) }}
```

输出（`float`）：`21.5`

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
round(
    value: Any,
    precision: int = 0,
    method: str = "common",
    default: Any,
) -> float | int | Any
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`any`，必需）：要舍入的值。必须是数字或可以转换为浮点数的字符串。
- **`precision`**（`integer`，可选，默认 `0`）：要舍入到的小数位数。默认为 `0`，此时返回整数。
- **`method`**（`string`，可选，默认 `"common"`）：要使用的舍入方法。可以是 `common`、`ceil`、`floor` 或 `half` 之一。默认为 `common`。
- **`default`**（`any`，可选）：转换失败时返回的值，例如 `0`。如果省略 `default` 且转换失败，`round` 会引发错误，模板将失败。

## 舍入方法

`round` 过滤器支持四种舍入方法：

### Common（默认）

默认方法使用 Python 内置的舍入方式，遵循"四舍六入五成双"（银行家舍入）策略。恰好位于两个数字中间的值会被舍入到最接近的偶数。

**舍入到 1 位小数**

```jinja
{{ 21.456 | round(1) }}
```

输出（`float`）：`21.5`

**银行家舍入：2.5 舍入到偶数**

```jinja
{{ 2.5 | round(0) }}
```

输出（`integer`）：`2`

**高于中间点的值向上舍入**

```jinja
{{ 2.7 | round(0) }}
```

输出（`integer`）：`3`

**银行家舍入：3.5 向上舍入到偶数 4**

```jinja
{{ 3.5 | round(0) }}
```

输出（`integer`）：`4`

### Ceil（始终向上舍入）

始终向上舍入到给定精度下的下一个值。

**始终向上舍入**

```jinja
{{ 21.1 | round(0, "ceil") }}
```

输出（`integer`）：`22`

### Floor（始终向下舍入）

始终向下舍入到给定精度下的前一个值。

**始终向下舍入**

```jinja
{{ 21.9 | round(0, "floor") }}
```

输出（`integer`）：`21`

### Half（舍入到最接近的 0.5）

将值舍入到最接近的 0.5 增量。这对于以半度为步长工作的恒温器和其他 设备 非常有用。

```jinja
{{ 21.3 | round(0, "half") }}
```

输出（`float`）：`21.5`

## 值得了解的信息

- 默认的 `common` 方法使用银行家舍入，其中 0.5 会舍入到最接近的偶数。因此 `2.5 | round` 的结果是 `2`，而不是 `3`。
- 当 `precision=0`（默认值）时，结果是整数。当精度非零时，结果是浮点数。
- `half` 方法舍入到最接近的 0.5，而不是最接近的整数。
- 例如，2.7 使用 common 和 ceil 时舍入为 3，使用 floor 时舍入为 2。
- 使用 half 时，将精度设置为 1 或更高以保留 .5：2.7 | round(1, 'half') 的结果是 2.5。当精度为 0 时，结果会被截断为整数，因此 2.7 | round(0, 'half') 的结果是 2

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 显示整洁的温度值

将温度传感器舍入到一位小数，以便在仪表盘上显示。

```jinja
{{ states("sensor.outdoor_temperature") | float(0) | round(1) }}
```

输出（`float`）：`18.3`

### 为资源规划向上舍入

在计算需要多少物品时，始终向上舍入，以免数量不足。

**所需油漆罐数（每罐可覆盖 10 平方米）**

```jinja
{{ (states("sensor.paint_area") | float(0) / 10) | round(0, "ceil") }}
```

输出（`integer`）：`4`

### 将费用舍入到两位小数

显示能源费用时保留恰好两位小数。

```jinja
{{ (states("sensor.energy_today") | float(0) * 0.25) | round(2) }}
```

输出（`float`）：`3.47`

### 将恒温器设置到最接近的半度

将计算出的目标温度舍入到最接近的 0.5，以匹配恒温器接受的值。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: climate.set_temperature
      target:
        entity_id: climate.living_room
      data:
        temperature: >
          {{
            states("sensor.desired_temperature")
            | float(20) | round(0, "half")
          }}
```

</details>

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [转换为浮点数：float](/home-assistant/template-functions/float/) - 将值转换为浮点数，转换失败时可返回可选的默认值。




- [转换为整数：int](/home-assistant/template-functions/int/) - 将值转换为整数，转换失败时可返回可选的默认值。




- [数值相乘：multiply](/home-assistant/template-functions/multiply/) - 将数值乘以指定的量，转换失败时可返回可选的默认值。




- [为数值添加：add](/home-assistant/template-functions/add/) - 将指定的数值加到一个数值上，如果转换失败可返回可选的默认值。
