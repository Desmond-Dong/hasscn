---
title: 获取第一项：first
function_name: first
description: 返回列表的第一项或字符串的第一个字符。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: any
limited: true
since: 0.7
related_functions:
  - last
  - sort
  - select
search: false
---

# 获取第一项：first

`first` 过滤器返回列表的第一项或字符串的第一个字符。它提供了一种简洁易读的方式来访问序列的开头。

它通常用于过滤器链的末尾，在对 实体 列表进行排序、筛选或其他缩小范围的操作之后，选取最上面的结果。例如，在按数值对温度 传感器 排序后，可以使用 `first` 获取最冷的读数。在按状态筛选灯之后，使用 `first` 获取第一个匹配项。在处理实体集合时，它是最常用的过滤器之一。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ [10, 20, 30] | first }}
```

输出（`integer`）：`10`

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
first(
    value: list,
) -> Any
```

### 函数参数

可以向此过滤器提供以下参数。

- **`value`**（`any`，必需）：要从中获取第一项的列表或字符串。必须是非空序列。

## 值得了解

- 如果序列为空，则结果未定义。它会显示为空，并且模板编辑器会显示警告。如果模板进一步使用该结果，例如在 `(items | first).name` 中，则会报错。如果可能为空，请与 [`| default(value)`](/home-assistant/template-functions/default/) 链式使用。
- 适用于任何序列，包括字符串（返回第一个字符）和生成器。
- `first` 不会排序。它按接收到的顺序返回第一项。例如，[`expand`](/home-assistant/template-functions/expand/) 的结果并未排序，因此如果顺序很重要，请先添加 [`| sort(attribute="entity_id")`](/home-assistant/template-functions/sort/)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 获取温度最低的实体

状态是文本，因此直接对状态排序会把 `"9"` 排在 `"21"` 之后。为了按温度排序，本示例将每个温度（作为数字）与其实体 ID 配对。然后对这些配对进行排序，并选取第一个（即最低的）。没有数字的传感器（例如不可用的传感器）将被排除。如果没有传感器具有数字，模板将不返回任何内容。

```jinja
{% set sensors = expand("sensor.temperature_sensors")
  | selectattr("state", "is_number") | list %}
{% if sensors %}
{{
  zip(
    sensors | map(attribute="state") | map("float"),
    sensors | map(attribute="entity_id")
  )
  | sort
  | first
  | last
}}
{% endif %}
```

输出（`string`）：`sensor.bedroom_temperature`

### 获取第一个处于开启状态的灯

查找当前开启的第一个灯。

```jinja
{{
  expand("light.home_lights")
  | selectattr("state", "eq", "on")
  | map(attribute="entity_id")
  | first
}}
```

输出（`string`）：`light.kitchen`

### 字符串的第一个字符

`first` 过滤器也适用于字符串，会返回第一个字符。

```jinja
{{ "Hello" | first }}
```

输出（`string`）：`H`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取最后一项：last](/home-assistant/template-functions/last/) - 返回列表的最后一项或字符串的最后一个字符。




- [排序列表：sort](/home-assistant/template-functions/sort/) - 对列表中的项目进行排序，支持基于属性的排序和反向排序。




- [按测试筛选条目：select](/home-assistant/template-functions/select/) - 筛选列表，仅保留通过给定测试的条目。
