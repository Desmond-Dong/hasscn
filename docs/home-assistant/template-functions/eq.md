---
title: 测试相等：eq
function_name: eq
description: 测试两个值是否相等。也称为 equalto 或 ==。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - test
aliases:
  - equalto
  - '"=="'
category: comparison
return_type: boolean
limited: true
since: 0.7
related_functions:
  - ne
  - gt
  - ge
  - lt
  - le
search: false
---

# 测试相等：eq

`eq` 测试用于检查两个值是否相等。它也可以通过别名 `equalto` 和 `==` 使用。与 `is` 一起使用时，读起来很自然：`value is eq(other)`。

虽然你始终可以在 `{% if %}` 条件中直接使用 `==`，但在配合 [`selectattr`](/home-assistant/template-functions/selectattr/)、[`rejectattr`](/home-assistant/template-functions/rejectattr/)、[`select`](/home-assistant/template-functions/select/) 和 [`reject`](/home-assistant/template-functions/reject/) 使用时，`eq` 测试就变得必不可少。这些过滤器要求以字符串形式提供测试名称，而 `eq` 让你无需编写循环即可根据相等性过滤集合。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为测试**

```jinja
{% if 5 is eq(5) %}
  Equal
{% endif %}
```

输出（`string`）：`Equal`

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
eq(
    value: Any,
    other: Any,
) -> bool
```

### 函数参数

可以向此函数提供以下参数。

- **`value`**（`any`，必需）：要测试的值。这是比较的左侧。
- **`other`**（`any`，必需）：用于比较的值。

## 别名

此测试也可以用作：
- `equalto` - `value is equalto(other)`
- `==` - 仅作为 [`select`](/home-assistant/template-functions/select/) 或 [`selectattr`](/home-assistant/template-functions/selectattr/) 中的测试名称，例如 `selectattr("state", "==", "on")`。`value is ==(other)` 不可行。

## 与 selectattr 配合使用

`eq` 最常见的用法是按属性值过滤对象列表。

**查找所有处于开启状态的灯**

```jinja
{{
  states.light
  | selectattr("state", "eq", "on")
  | map(attribute="name") | list
}}
```

输出（`list`）：`['Living Room', 'Kitchen']`

## 须知

- 数字和字符串即使看起来相同，也会被比较为不相等。`"5" is eq(5)` 为 `false`。
- 实体状态始终是字符串。要比较状态，请使用字符串，例如 `selectattr("state", "eq", "5")`。数字 `5` 不匹配状态 `"5"`。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 按状态过滤实体

查找所有当前处于关闭状态的二进制传感器。

```jinja
{{
  states.binary_sensor
  | selectattr("state", "eq", "off")
  | map(attribute="entity_id") | list
}}
```

输出（`list`）：`['binary_sensor.front_door', 'binary_sensor.garage']`

### 比较列表中的值

使用 [`select`](/home-assistant/template-functions/select/) 查找匹配特定值的项目。

```jinja
{{ [1, 2, 3, 2, 1] | select("eq", 2) | list }}
```

输出（`list`）：`[2, 2]`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [测试不等于：ne](/home-assistant/template-functions/ne/) - 测试两个值是否不相等。也称为 !=。




- [大于测试：gt](/home-assistant/template-functions/gt/) - 测试一个值是否大于另一个值。也称为 greaterthan 或 >。




- [测试大于或等于：ge](/home-assistant/template-functions/ge/) - 测试一个值是否大于或等于另一个值。也称为 >=。




- [小于测试：lt](/home-assistant/template-functions/lt/) - 测试一个值是否小于另一个值。也称为 lessthan 或 <。




- [小于或等于测试：le](/home-assistant/template-functions/le/) - 测试一个值是否小于或等于另一个值。也称为 <=。
