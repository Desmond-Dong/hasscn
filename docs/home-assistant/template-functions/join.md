---
title: 将列表连接为字符串：join
function_name: join
description: 将值列表连接为单个字符串，每个元素之间使用分隔符。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: strings
return_type: string
limited: true
since: 0.7
related_functions:
  - flatten
  - set
search: false
---

# 将列表连接为字符串：join

`join` 过滤器可将值列表连接为单个字符串，并在每个元素之间放置分隔符。您也可以连接对象列表中某个特定属性的值。
每当您需要将列表项转换为易读的字符串时，这都非常有用。例如，您可能想列出当前处于开启状态的 实体 的名称、为通知构建以逗号分隔的摘要，或者连接一列房间名称以便在仪表盘上显示。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ ["living room", "kitchen", "bedroom"] | join(", ") }}
```

输出（`string`）：`living room, kitchen, bedroom`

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
join(
    value: list,
    separator: str = "",
    attribute: str | None = None,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`list`，必需）：要连接为字符串的值列表。每个元素在连接之前都会先被转换为字符串。
- **`separator`**（`string`，可选，默认 `""`）：放置在各元素之间的字符串。默认为空字符串（无分隔符）。
- **`attribute`**（`string`，可选）：如果列表中包含对象，则按该属性进行连接，而不是连接对象本身。

## 不使用分隔符进行连接

默认情况下，元素会被直接连接在一起，中间没有任何分隔符。

**连接字母**

```jinja
{{ ["a", "b", "c"] | join }}
```

输出（`string`）：`abc`

## 小贴士

- 默认分隔符为空字符串，因此在不提供参数时，各元素会直接连接在一起。
- 每个元素都会自动转换为字符串，因此您可以连接数字、布尔值以及其他类型。
- 每个元素都必须是具体的。由 [`select`](/home-assistant/template-functions/select/) 或 [`selectattr`](/home-assistant/template-functions/selectattr/) 生成的可迭代对象无需转换，但生成器应先转换为具体的列表。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 在通知中列出已开启的灯

构建一个易于阅读的列表，列出当前处于开启状态的灯。

```jinja
{% set lights = ["Living room", "Kitchen", "Porch"] %}
Lights on: {{ lights | join(", ") }}
```

输出（`string`）：`Lights on: Living room, Kitchen, Porch`

### 从多个部分构建路径

使用分隔符将各个路径片段连接在一起。

```jinja
{{ ["home", "user", "config"] | join("/") }}
```

输出（`string`）：`home/user/config`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [展平嵌套列表：flatten](/home-assistant/template-functions/flatten/) - 将嵌套列表展平为单个扁平列表。




- [转换为集合：set](/home-assistant/template-functions/set/) - 将可迭代对象转换为集合，去除重复值。
