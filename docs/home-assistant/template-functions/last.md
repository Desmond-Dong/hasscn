---
title: 获取最后一项：last
function_name: last
description: 返回列表的最后一项或字符串的最后一个字符。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: any
limited: true
since: 0.7
related_functions:
  - first
  - sort
  - select
search: false
---

# 获取最后一项：last

`last` 过滤器返回列表的最后一项或字符串的最后一个字符。它提供了一种简洁、易读的方式来访问序列的末尾。

这通常用于从排序或过滤后的列表中获取最终结果。例如，在按状态值对 传感器 进行排序后，`last` 会给出最高的读数。在过滤最近事件列表后，`last` 会给出最近的一条。它与 [`first`](/home-assistant/template-functions/first/) 自然搭配，可以访问序列的两端。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ [10, 20, 30] | last }}
```

输出（`integer`）：`30`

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
last(
    value: list,
) -> Any
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`any`，必需）：要从中获取最后一项的列表或字符串。必须是非空序列。

## 注意事项

- 如果序列为空，结果为未定义。它会显示为空，并且模板编辑器会显示警告。如果模板进一步使用该结果，例如在 `(items | last).name` 中，你会得到一个错误。可以与 [`| default(value)`](/home-assistant/template-functions/default/) 链接使用以提供回退值。
- 像 [`select`](/home-assistant/template-functions/select/) 和 [`map`](/home-assistant/template-functions/map/) 这样的过滤器返回的是生成器。`last` 无法从末尾读取生成器，因此会导致错误。请在 `last` 之前添加 [`| list`](/home-assistant/template-functions/list/)。
- 数字会导致错误。字符串则返回其最后一个字符。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 获取最高温度

保留状态为数字的温度传感器的状态，进行转换，按升序排序，然后选取最后一个（最高的）。

```jinja
{{
  expand("sensor.temperature_sensors")
  | map(attribute="state")
  | select("is_number")
  | map("float")
  | sort
  | last
}}
```

输出（`float`）：`23.5`

### 获取最近更改的实体

按实体的最后更改时间排序，并选取最后一个。

```jinja
{{
  expand("light.home_lights")
  | sort(attribute="last_changed")
  | map(attribute="entity_id")
  | list
  | last
}}
```

输出（`string`）：`light.bedroom`

### 字符串的最后一个字符

`last` 过滤器也适用于字符串，返回最后一个字符。

```jinja
{{ "Hello" | last }}
```

输出（`string`）：`o`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取第一项：first](/home-assistant/template-functions/first/) - 返回列表的第一项或字符串的第一个字符。




- [排序列表：sort](/home-assistant/template-functions/sort/) - 对列表中的项目进行排序，支持基于属性的排序和反向排序。




- [按测试筛选条目：select](/home-assistant/template-functions/select/) - 筛选列表，仅保留通过给定测试的条目。
