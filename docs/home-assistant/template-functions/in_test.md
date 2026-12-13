---
title: 测试是否在序列中：in
function_name: in
description: 测试某个值是否包含在序列中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - test
category: type
return_type: boolean
limited: true
since: 0.7
related_functions:
  - eq
  - contains
  - sequence
  - select
search: false
---

# 测试是否在序列中：in

`in` 测试检查某个值是否包含在给定序列（列表、元组或字符串）中。如果找到该值则返回 `true`，否则返回 `false`。使用 `value is in(sequence)` 执行检查。

当你想要检查某个 实体 的状态是否匹配多个可能值之一，或筛选集合时，此测试很有用。虽然你可以在条件中直接使用 Python 的 `in` 运算符（`if state in ["on", "off"]`），但 `in` 测试可用于期望测试名称的过滤器，例如 [`select`](/home-assistant/template-functions/select/) 和 [`reject`](/home-assistant/template-functions/reject/)。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为测试**

```jinja
{% if "on" is in(["on", "off", "idle"]) %}
  Found in list
{% endif %}
```

输出（`string`）：`Found in list`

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
in(
    value: Any,
    seq: Sequence,
) -> bool
```

### 函数参数

以下参数可提供给此测试。

- **`value`**（`any`，必需）：要在序列中搜索的值。
- **`seq`**（`list`，必需）：要在其中搜索的序列（列表、元组或字符串）。

## 注意事项

- 字符串成员判断区分大小写。`"ON" is in(["on", "off"])` 为 `false`。
- 对于字符串，这会检查子字符串是否存在，而不是进行整词匹配。
- 与 Python 的 `in` 运算符不同，这是一个 Jinja 测试，因此它可作为 [`select`](/home-assistant/template-functions/select/) 和 [`reject`](/home-assistant/template-functions/reject/) 中的过滤器参数使用。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 检查状态是否为多个值之一

验证某个 传感器 的状态是否匹配预期的一组值。

```jinja
{% set state = states("climate.thermostat") %}
{% if state is in(["heat", "cool", "auto"]) %}
  Climate is active: {{ state }}
{% else %}
  Climate is idle
{% endif %}
```

输出（`string`）：`Climate is active: heat`

### 检查字符串中的子字符串

`in` 测试也适用于字符串，会检查子字符串成员关系。

```jinja
{{ "error" is in("Connection error occurred") }}
```

输出（`boolean`）：`true`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [测试相等：eq](/home-assistant/template-functions/eq/) - 测试两个值是否相等。也称为 equalto 或 ==。




- [检查值是否包含另一个值：contains](/home-assistant/template-functions/contains/) - 测试一个值是否包含另一个值。适用于字符串、列表和字典。




- [sequence 测试](/home-assistant/template-functions/sequence/) - 测试一个值是否为序列（sequence，列表、元组、字符串或字典）。




- [按测试筛选条目：select](/home-assistant/template-functions/select/) - 筛选列表，仅保留通过给定测试的条目。
