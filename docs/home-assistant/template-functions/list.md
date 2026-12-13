---
title: 转换为列表：list
function_name: list
description: 将值转换为列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: type
return_type: list
limited: true
since: 0.7
related_functions:
  - list_test
  - set
  - tuple
  - flatten
  - zip
search: false
---

# 转换为列表：list

`list` 过滤器将值转换为列表。应用于字符串时，它将字符串拆分为单个字符组成的列表。应用于字典时，它返回由字典的键组成的列表。应用于生成器或集合等其他集合类型时，它会将它们实体化为列表。
该过滤器常用于过滤器链的末尾，将 [`select`](/home-assistant/template-functions/select/)、[`reject`](/home-assistant/template-functions/reject/)、[`map`](/home-assistant/template-functions/map/)、[`selectattr`](/home-assistant/template-functions/selectattr/) 及类似过滤器的结果实体化为实际的列表。这些过滤器返回的是生成器（惰性序列），在进一步操作或显示结果之前，需要先将它们转换为列表。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ "hello" | list }}
```

输出（`list`）：`['h', 'e', 'l', 'l', 'o']`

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
value | list() -> list
```

### 函数参数

可以为该过滤器提供以下参数。

- **`value`**（`any`，必需）：要转换为列表的值。字符串会转换为字符列表，字典会转换为键列表，其他集合会被实体化为列表。

## 实体化过滤器链

大多数模板选择类过滤器（如 [`select`](/home-assistant/template-functions/select/)、[`reject`](/home-assistant/template-functions/reject/) 和 [`map`](/home-assistant/template-functions/map/)）都会返回生成器。使用 `list` 过滤器可以将它们转换为实际的列表。

**实体化 select 过滤器的结果**

```jinja
{{ [1, 2, 3, 4, 5] | select("gt", 3) | list }}
```

输出（`list`）：`[4, 5]`

## 注意事项

- 在 [`select`](/home-assistant/template-functions/select/)、[`reject`](/home-assistant/template-functions/reject/)、[`map`](/home-assistant/template-functions/map/)、[`selectattr`](/home-assistant/template-functions/selectattr/) 和 [`rejectattr`](/home-assistant/template-functions/rejectattr/) 之后使用它，以便对结果进行计数、循环或切片。
- 应用于字符串时，会生成单个字符组成的列表。如需按单词拆分，请使用 `split(" ")`。
- 应用于字典时，会生成键的列表，而不是值或键值对。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 将字典的键获取为列表

从字典中提取键并组成列表。

```jinja
{{ {"name": "Kitchen", "temperature": 21.5} | list }}
```

输出（`list`）：`['name', 'temperature']`

### 将实体名称收集到列表中

收集当前处于开启状态的所有灯具名称，组成一个列表用于显示。

```jinja
{{
  states.light
  | selectattr("state", "eq", "on")
  | map(attribute="name")
  | list
}}
```

输出（`list`）：`['Living Room', 'Kitchen']`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：






- [转换为集合：set](/home-assistant/template-functions/set/) - 将可迭代对象转换为集合，去除重复值。




- [转换为元组：tuple](/home-assistant/template-functions/tuple/) - 将可迭代对象转换为元组。




- [展平嵌套列表：flatten](/home-assistant/template-functions/flatten/) - 将嵌套列表展平为单个扁平列表。




- [组合可迭代对象：zip](/home-assistant/template-functions/zip/) - 将多个可迭代对象按位置配对，压缩成一个元组列表。
