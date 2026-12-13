---
title: sequence 测试
function_name: sequence
description: 测试一个值是否为序列（sequence，列表、元组、字符串或字典）。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - test
category: type
return_type: boolean
limited: true
since: 0.7
related_functions:
  - iterable
  - mapping
  - list
  - typeof
search: false
---

# sequence 测试

`sequence` 测试检查一个值是否具有长度并且可以被索引。这包括列表、元组、字符串和字典。与 [`iterable`](/home-assistant/template-functions/iterable/) 测试不同，它对生成器和集合返回 `false`。它对数字和 `none` 也返回 `false`。

当你需要区分序列（有序、可索引的集合）和映射（mapping，键值对集合）时，这个测试非常有用。例如，在处理可能是列表或字典的 实体 属性时，使用 `sequence` 进行测试（并确认该值不是 [`mapping`](/home-assistant/template-functions/mapping/)）可以让你确定访问数据的正确方式。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为测试**

```jinja
{% if [1, 2, 3] is sequence %}
  It is a sequence
{% endif %}
```

输出（`string`）：`It is a sequence`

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
sequence(
    value: Any,
) -> bool
```

### 函数参数

此测试可以接受以下参数。

- **`value`**（`any`，必需）：要测试的值。如果该值是序列（列表、元组、字符串或字典），则返回 `true`。

## 背景知识

- 在 Jinja 中，字典也会通过此测试，因此当你需要排除字典时，请配合 `is not mapping` 使用。
- 字符串会作为序列通过测试，因为它们的行为类似于字符组成的序列。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 检查各种类型

列表、字符串和字典都是序列，但数字不是。

```jinja
{{ [1, 2, 3] is sequence }}
{{ "hello" is sequence }}
{{ {"a": 1} is sequence }}
{{ 42 is sequence }}
```

输出（`boolean`）：

```text
true
true
true
false
```

### 确定如何处理数据

在索引访问之前，先检查某个属性是否为类似列表的序列。

```jinja
{% set data = state_attr("sensor.forecast", "list") %}
{% if data is sequence and data is not mapping %}
  First item: {{ data[0] }}
{% endif %}
```

输出（`string`）：`First item: sunny`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [测试是否可迭代：iterable](/home-assistant/template-functions/iterable/) - 测试一个值是否可迭代。




- [Test if mapping: mapping](/home-assistant/template-functions/mapping/) - 测试一个值是否为映射（mapping，字典）。




- [转换为列表：list](/home-assistant/template-functions/list/) - 将值转换为列表。




- [获取值的类型：typeof](/home-assistant/template-functions/typeof/) - 以字符串形式返回值的类型名称。
