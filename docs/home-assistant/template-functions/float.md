---
title: 转换为浮点数：float
function_name: float
description: 将值转换为浮点数，转换失败时可返回可选的默认值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: type
return_type: float
limited: true
since: 0.7
related_functions:
  - int
  - is_number
  - round
  - bool
search: false
---

# 转换为浮点数：float

`float` 模板函数将值转换为浮点数。如果值无法转换，它会返回你提供的默认值，而不是抛出错误。这种"宽容"的行为使得它可以安全地用于有时可能为 `unavailable` 或 `unknown` 的 传感器 值。

在 Home Assistant 中，所有 实体 状态都以字符串形式存储，即使它们表示的是数字。这意味着 `states("sensor.temperature")` 返回的是 `21.5`（字符串），而不是 `21.5`（数字）。在对状态值进行任何数学运算之前，例如将其与阈值比较、将值相加或在计算中使用它，你必须先将其转换为数字。`float` 函数（或过滤器）是执行此操作的标准方法。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ float("21.5") }}
```

输出（`float`）：`21.5`

**作为过滤器**

```jinja
{{ states("sensor.temperature") | float }}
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
float(
    value: Any,
    default: Any,
) -> float | Any
```

### 函数参数

以下参数可以提供给此函数。

- **`value`**（`any`，必需）：要转换为浮点数的值。表示数字的字符串（如 `21.5`）会被转换。非数值会抛出错误，除非提供了默认值。
- **`default`**（`any`，可选）：转换失败时返回的值，例如 `0`。如果省略 `default` 且转换失败，`float` 会抛出错误并导致模板失败。最好始终设置 `default`。

## 使用默认值

由于 传感器 状态可能是 `unavailable` 或 `unknown`，请始终提供默认值，以防止你的 模板 失效。

**使用默认值的安全转换**

```jinja
{{ states("sensor.temperature") | float(0) }}
```

输出（`float`）：`21.5`

如果传感器状态为 `unavailable`，这将返回 `0` 而不是抛出错误。

## 为什么需要转换

Home Assistant 中所有实体状态都是字符串。如果不进行转换，比较和数学运算会产生意外结果或错误：

**将传感器值与阈值进行比较**

```jinja
{{ states("sensor.temperature") | float > 25 }}
```

输出（`boolean`）：`false`

## 需要知道的事项

- 不提供默认值时，转换失败会抛出错误，可能导致模板失效。从实体状态读取值时，请始终传递默认值。
- 当输入为 `None`、`unavailable`、`unknown` 或任何无法转换的值时，会返回默认值。
- 默认值不必是数字。当你想要一个可读的回退值时，传递像 `"unknown"` 这样的字符串是有效的。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 计算温差

计算室内和室外温度之间的差值。

```jinja
{{
  (states("sensor.indoor_temperature") | float(0))
  - (states("sensor.outdoor_temperature") | float(0))
}}
```

输出（`float`）：`5.3`

### 在自动化 触发器 中使用

当用电量超过阈值时触发。`float` 过滤器确保字符串状态作为数字进行比较。

```yaml
trigger:
  - trigger: template
    value_template: >
      {{ states("sensor.power_usage") | float(0) > 3000 }}
```

### 在通知中使用回退值进行转换

发送包含传感器值的 通知，如果传感器不可用，则使用可读的回退值。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The humidity is
          {{ states("sensor.humidity") | float("unknown") }}%
```

</details>

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [转换为整数：int](/home-assistant/template-functions/int/) - 将值转换为整数，转换失败时可返回可选的默认值。




- [测试值是否为数字：is_number](/home-assistant/template-functions/is_number/) - 测试某个值是否可以转换为有限数字。




- [对数字进行四舍五入：round](/home-assistant/template-functions/round/) - 使用多种舍入方法将数值四舍五入到指定的小数位数。




- [转换为布尔值：bool](/home-assistant/template-functions/bool/) - 将值转换为布尔值（true/false），并可在转换失败时提供可选的默认值。
