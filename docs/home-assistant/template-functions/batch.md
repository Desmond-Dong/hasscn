---
title: 将列表拆分为批次：batch
function_name: batch
description: 将列表拆分为指定大小的较小批次。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: list
limited: true
since: 0.7
related_functions:
  - slice
  - groupby
  - flatten
search: false
---

# 将列表拆分为批次：batch

`batch` 过滤器将一个列表拆分为给定大小的较小子列表（批次）。如果最后一个批次的条目数少于请求的大小，你可以选择提供一个填充值来补齐它。

当你需要以固定大小的分组来处理或显示条目时，这非常有用。例如，你可能想在仪表盘上以每行三个的方式显示 实体，创建每条消息包含有限数量条目的通知消息，或者以可管理的块来遍历一个大型的 设备 列表。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ [1, 2, 3, 4, 5] | batch(2) | list }}
```

输出（`list`）：`[[1, 2], [3, 4], [5]]`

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
batch(
    value: list,
    linecount: int,
    fill_with: Any = None,
) -> list[list]
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`list`，必需）：要拆分为批次的列表。
- **`linecount`**（`integer`，必需）：每个批次的条目数。
- **`fill_with`**（`any`，可选）：当最后一个批次的条目数少于批次大小时，用于填充该批次的值。如果未提供，最后一个批次可能比其他批次短。

## 填充最后一个批次

使用 `fill_with` 参数来填充最后一个批次，使所有批次具有相同数量的条目。

```jinja
{{ [1, 2, 3, 4, 5] | batch(3, "N/A") | list }}
```

输出（`list`）：`[[1, 2, 3], [4, 5, "N/A"]]`

## 须知

- 返回一个生成器，因此在将其与 [`length`](/home-assistant/template-functions/length/) 一起使用或迭代两次之前，请先添加 [`| list`](/home-assistant/template-functions/list/)。
- 如果不使用 `fill_with`，最后一个批次可能小于请求的大小。
- 批次大小必须是正整数。传入零会引发错误。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 按行显示实体

将实体状态列表拆分为每行三个，以便进行格式化显示。

```jinja
{% set lights = ["light.kitchen", "light.bedroom", "light.hall",
                 "light.porch", "light.garage"] %}
{% for row in lights | batch(3) %}
  Row {{ loop.index }}: {{ row | join(", ") }}
{% endfor %}
```

输出（`string`）：

```text
Row 1: light.kitchen, light.bedroom, light.hall
Row 2: light.porch, light.garage
```

### 分块处理设备

以可管理的批次遍历一个大型的条目列表。

```jinja
{% set items = range(10) | list %}
{% for chunk in items | batch(4) %}
  Batch {{ loop.index }}: {{ chunk | join(", ") }}
{% endfor %}
```

输出（`string`）：

```text
Batch 1: 0, 1, 2, 3
Batch 2: 4, 5, 6, 7
Batch 3: 8, 9
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [将列表切分为子列表：slice](/home-assistant/template-functions/slice/) - 将一个列表切分为指定数量的、大小大致相等的子列表。




- [按属性对项目分组：groupby](/home-assistant/template-functions/groupby/) - 按共同属性对项目列表进行分组，生成 (grouper, list) 对的列表。




- [展平嵌套列表：flatten](/home-assistant/template-functions/flatten/) - 将嵌套列表展平为单个扁平列表。
