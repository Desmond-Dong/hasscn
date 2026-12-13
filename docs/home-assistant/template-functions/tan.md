---
title: 正切：tan
function_name: tan
description: 返回以弧度给出的值的正切。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: math
return_type: float
limited: true
since: 0.117
related_functions:
  - sin
  - cos
  - asin
  - acos
  - atan
  - atan2
search: false
---

# 正切：tan

`tan` 模板函数返回以弧度给出的值的正切。它封装了 Python 的 `math.tan`，因此输入应为以弧度（而非角度）度量的角度。

这在涉及坡度、梯度或从 传感器 数据推导出的角度的计算中非常有用。例如，你可以用它根据太阳高度角计算投影阴影的长度。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ tan(0.7854) }}
```

输出（`float`）：`1.0`

**作为过滤器**

```jinja
{{ 0.7854 | tan }}
```

输出（`float`）：`1.0`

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
tan(
    value: Any,
    default: Any,
) -> float
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`float`，必需）：要计算正切的角度，以弧度为单位。必须为数值。
- **`default`**（`any`，可选）：计算失败时返回的值，例如 `0`。例如，当输入不是数值时计算会失败。如果省略 `default` 且计算失败，`tan` 将引发错误并导致模板失败。

## 使用默认值

如果输入值可能不是数值，请提供默认值以避免错误。这样可以在传感器暂时不可用时防止你的 模板 出错。

```jinja
{{ tan(states("sensor.slope_angle"), default=0) }}
```

输出（`float`）：`0`

## 注意事项

- 输入应为弧度而非角度。在传入之前，请将角度值乘以 `pi / 180`。
- 正切在 90 度、270 度（依此类推）处无定义。由于浮点数行为，接近这些角度的输入会返回非常大的数值。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 已知角度的正切

先将 45 度转换为弧度，再计算其正切。

```jinja
{{ tan(45 * (pi / 180)) }}
```

输出（`float`）：`1.0`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::



















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [正弦：sin](/home-assistant/template-functions/sin/) - 返回以弧度表示的值的正弦。




- [余弦：cos](/home-assistant/template-functions/cos/) - 返回以弧度表示的值的余弦。




- [反正弦（逆正弦）：asin](/home-assistant/template-functions/asin/) - 返回某个值的反正弦（逆正弦），单位为弧度。




- [反余弦：acos](/home-assistant/template-functions/acos/) - 返回一个值的反余弦（arc cosine），单位为弧度。




- [反正切（逆正切）：atan](/home-assistant/template-functions/atan/) - 返回一个值的反正切（逆正切），单位为弧度。




- [四象限反正切：atan2](/home-assistant/template-functions/atan2/) - 返回 y/x 的四象限反正切值，单位为弧度。
