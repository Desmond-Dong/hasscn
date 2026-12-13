---
title: 展平嵌套列表：flatten
function_name: flatten
description: 将嵌套列表展平为单个扁平列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: collection
return_type: list
limited: true
since: 2023.1
related_functions:
  - shuffle
  - combine
  - expand
search: false
---

# 展平嵌套列表：flatten

`flatten` 模板函数接收一个包含其他列表的列表（嵌套列表），并将其展平为单个扁平列表。所有层级嵌套中的项目都会被提升到顶层，这对于处理深度嵌套的数据结构非常有用。

当你从多个来源收集数据、而每个来源都返回一个列表，最终得到一个列表的列表时，这个函数就很有用。例如，你可能会从多个各自返回一组数值列表的 传感器 中收集属性，或者你可能合并多个组并希望得到包含所有 实体 的单个扁平列表。可选的 `levels` 参数让你可以控制要展平的嵌套层级数，因此如有需要，你可以对深度嵌套的结构进行部分展平。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ flatten([[1, 2], [3, [4, 5]]]) }}
```

输出（`list`）：`[1, 2, 3, 4, 5]`

**作为过滤器**

```jinja
{{ [[1, 2], [3, [4, 5]]] | flatten }}
```

输出（`list`）：`[1, 2, 3, 4, 5]`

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
flatten(
    value: list,
    levels: int | None = None,
) -> list
```

### 函数参数

以下参数可以提供给此函数。

- **`value`**（`list`，必需）：要展平的嵌套列表。它可以是除文本以外的任何集合，例如列表、元组或集合。文本、数字或其他单个值会引发错误。
- **`levels`**（`integer`，可选）：要展平的嵌套层级数。如果未提供，则完全展平所有层级。设置为 `1` 时仅展平一层深度。设置为 `0` 时得到未展平的副本。

## 控制展平深度

默认情况下，`flatten` 会移除所有嵌套。使用 `levels` 参数可以控制展平的深度。

```jinja
{{ [[1, [2, 3]], [4, [5, 6]]] | flatten(levels=1) }}
```

输出（`list`）：`[1, [2, 3], 4, [5, 6]]`

## 须知

- 如果不使用 `levels`，每一层嵌套都会被移除，这在深度结构化的数据上可能会产生令人意外的结果。
- 除文本以外的任何嵌套集合都会被解包，包括元组和集合。文本会保持为单个项目。
- 列表中的字典会被替换为其键。
- `none` 项目会保留在列表中。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 展平来自多个实体的传感器属性

当多个 传感器 各自在某个属性中返回一个列表时，将它们合并并展平为一个列表。

```jinja
{{
  [
    state_attr("sensor.room_a", "device_list"),
    state_attr("sensor.room_b", "device_list")
  ] | flatten
}}
```

输出（`list`）：`["device_1", "device_2", "device_3", "device_4"]`

### 展平并统计唯一项目

展平一个嵌套结构，然后统计唯一值。

```jinja
{{ [[1, 2, 3], [2, 3, 4], [4, 5]] | flatten | unique | list | count }}
```

输出（`integer`）：`5`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [随机打乱列表：shuffle](/home-assistant/template-functions/shuffle/) - 随机打乱列表中的项目顺序。




- [合并字典：combine](/home-assistant/template-functions/combine/) - 将多个字典合并为一个。




- [将组展开为实体：expand](/home-assistant/template-functions/expand/) - 将组和地理位置区域展开为单个实体状态对象的列表。
