---
title: 组合可迭代对象：zip
function_name: zip
description: 将多个可迭代对象按位置配对，压缩成一个元组列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: functional
return_type: list
limited: true
since: 2024.7
related_functions:
  - combine
search: false
---

# 组合可迭代对象：zip

`zip` 模板函数将两个或多个列表（或其他集合）逐个元素地组合起来，生成一个元组列表，其中每个元组包含来自每个输入列表的一个元素。它的行为与 Python 内置的 `zip()` 函数完全相同。如果列表长度不同，结果将被截断为最短列表的长度。

当你在不同的列表中拥有需要配对的相关数据时，这会非常有用。例如，你可能有一个房间名称列表和一个温度读数列表，希望将它们组合起来，使每个房间与其温度配对。或者你可能想并行遍历两个列表以构建格式化的输出。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ zip(["a", "b", "c"], [1, 2, 3]) | list }}
```

输出（`list`）：`[('a', 1), ('b', 2), ('c', 3)]`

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
zip(
    *iterables: Iterable,
) -> list[tuple]
```

### 函数参数

可以为该函数提供以下参数。

- **`iterables`**（`list`，必需）：两个或多个要压缩在一起的可迭代对象。每个可迭代对象为结果中的每个元组贡献一个元素。

## 配对相关数据

当数据分散在多个列表中时，`zip` 可以将它们组合在一起。

**将房间与温度配对**

```jinja
{% set rooms = ["Living room", "Bedroom", "Kitchen"] %}
{% set temps = [21.5, 19.8, 22.3] %}
{% for room, temp in zip(rooms, temps) %}
  {{ room }}: {{ temp }}°C
{% endfor %}
```

输出（`string`）：

```text
Living room: 21.5°C
Bedroom: 19.8°C
Kitchen: 22.3°C
```

## 长度不等的列表

当列表长度不同时，`zip` 会在最短的列表处停止。

**较短的列表优先**

```jinja
{{ zip([1, 2, 3], ["a", "b"]) | list }}
```

输出（`list`）：`[(1, 'a'), (2, 'b')]`

## 注意事项

- 返回一个迭代器。如果需要复用结果或直接显示，请将结果通过 [`list`](/home-assistant/template-functions/list/) 进行管道处理。
- 长度不同的输入列表会被静默截断为最短的长度。较长列表中多余的元素将被丢弃，且不会发出警告。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 构建格式化的摘要

将实体（entity）名称与其状态组合起来，创建一个摘要字符串。

```jinja
{% set names = ["Front door", "Back door", "Garage"] %}
{% set statuses = ["closed", "open", "closed"] %}
{% for name, status in zip(names, statuses) %}
  {{ name }} is {{ status }}
{% endfor %}
```

输出（`string`）：

```text
Front door is closed
Back door is open
Garage is closed
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::




## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [合并字典：combine](/home-assistant/template-functions/combine/) - 将多个字典合并为一个。
