---
title: 大于测试：gt
function_name: gt
description: 测试一个值是否大于另一个值。也称为 greaterthan 或 >。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - test
aliases:
  - greaterthan
  - '">"'
category: comparison
return_type: boolean
limited: true
since: 0.7
related_functions:
  - ge
  - lt
  - le
  - eq
  - ne
search: false
---

# 大于测试：gt

`gt` 测试用于检查一个值是否严格大于另一个值。它也可以通过别名 `greaterthan` 和 `>` 使用。与 `is` 搭配使用时，读起来很自然：`value is gt(other)`。

虽然你总是可以在条件中直接使用 `>`，但在使用 [`selectattr`](/home-assistant/template-functions/selectattr/)、[`select`](/home-assistant/template-functions/select/) 以及其他需要以字符串形式传入测试名称的类似过滤器时，`gt` 测试是必不可少的。这让你无需编写显式循环即可通过比较属性值来过滤集合。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为测试**

```jinja
{% if 10 is gt(5) %}
  Greater
{% endif %}
```

输出（`string`）：`Greater`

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
gt(
    value: Any,
    other: Any,
) -> bool
```

### 函数参数

以下参数可以提供给此函数。

- **`value`**（`any`，必需）：要测试的值。这是比较的左侧。
- **`other`**（`any`，必需）：要与之比较的值。

## 别名

此测试还可以用作：
- `greaterthan` - `value is greaterthan(other)`
- `>` - 仅作为 [`select`](/home-assistant/template-functions/select/) 或 [`selectattr`](/home-assistant/template-functions/selectattr/) 中测试的名称，例如 `select(">", 25)`。`value is >(other)` 无法使用。

## 与 selectattr 一起使用

筛选数值属性超过阈值的实体。

**电量超过 25% 的设备**

```jinja
{{
  states.sensor
  | selectattr("attributes.battery_level", "number")
  | selectattr("attributes.battery_level", "gt", 25)
  | map(attribute="name") | list
}}
```

输出（`list`）：`['Phone', 'Tablet']`

## 需要知道的事项

- 实体（entity）状态始终是字符串，因此使用此测试比较状态时比较的是文本，而不是数字。例如，`"9"` 和 `"unavailable"` 都会被视为大于 `"25"`。请改为比较数值属性，或先使用 [`float`](/home-assistant/template-functions/float/) 转换状态。
- 如果实体没有该属性，或其值为 `None`，比较将引发错误。要跳过这些实体，请先添加 [`selectattr("attributes.battery_level", "number")`](/home-assistant/template-functions/number_test/)，如上面的示例所示。
- 这是严格比较。等于阈值的值不会通过。如需大于或等于，请使用 [`ge`](/home-assistant/template-functions/ge/)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 筛选超过阈值的值

使用 [`select`](/home-assistant/template-functions/select/) 查找超过限制的数字。

```jinja
{{ [10, 25, 30, 15, 40] | select("gt", 20) | list }}
```

输出（`list`）：`[25, 30, 40]`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [测试大于或等于：ge](/home-assistant/template-functions/ge/) - 测试一个值是否大于或等于另一个值。也称为 >=。




- [小于测试：lt](/home-assistant/template-functions/lt/) - 测试一个值是否小于另一个值。也称为 lessthan 或 <。




- [小于或等于测试：le](/home-assistant/template-functions/le/) - 测试一个值是否小于或等于另一个值。也称为 <=。




- [测试相等：eq](/home-assistant/template-functions/eq/) - 测试两个值是否相等。也称为 equalto 或 ==。




- [测试不等于：ne](/home-assistant/template-functions/ne/) - 测试两个值是否不相等。也称为 !=。
