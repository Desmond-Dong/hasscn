---
title: 随机打乱列表：shuffle
function_name: shuffle
description: 随机打乱列表中的项目顺序。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: collection
return_type: list
limited: true
since: 2023.1
related_functions:
  - flatten
  - set
search: false
---

# 随机打乱列表：shuffle

`shuffle` 模板函数接收一个列表，并返回一个项目顺序随机排列的新列表。每次求值时，顺序都可能不同，这为您在 模板 中引入随机性提供了一种方式。

当您想从集合中随机选取一个项目，或以随机顺序显示内容时，这非常有用。例如，您可以打乱一组问候语列表，以便每次获得不同的欢迎消息；随机化 自动化 的顺序以错开它们的执行时间；或者随机选择一个播放列表。您还可以传入一个 `seed` 值来获得可复现的打乱结果，这在测试时或希望对给定输入获得相同随机顺序时很有帮助。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ shuffle(["a", "b", "c", "d"]) }}
```

输出（`list`）：`["c", "a", "d", "b"]`

**作为过滤器**

```jinja
{{ ["a", "b", "c", "d"] | shuffle }}
```

输出（`list`）：`["c", "a", "d", "b"]`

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
shuffle(
    *args: list | Any,
    seed: Any = None,
) -> list
```

### 函数参数

以下参数可以提供给此函数。

- **`value`**（`list`，必需）：要打乱顺序的项目列表。可以作为列表提供，也可以作为多个独立的参数提供。
- **`seed`**（`any`，可选）：可选的种子值，用于可复现的打乱。使用相同的种子时，每次都会产生相同的顺序。

## 使用种子实现可复现的打乱

传入一个种子以每次获得相同的打乱顺序。这在测试时，或者当您希望基于某个已知值获得一致的随机化结果时非常有用。

```jinja
{{ shuffle(["a", "b", "c", "d"], seed="fixed") }}
```

输出（`list`）：`["b", "d", "a", "c"]`

## 需要了解的信息

- 每次模板渲染时都会返回一个新的随机顺序。使用 `shuffle` 的模板实体（entity）会经常重新求值并发生变化。
- 传入一个 `seed` 可以获得可复现的顺序，这对于测试或需要与日期绑定的稳定随机性非常有用。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 随机选择一条问候语

打乱一个列表并取第一个项目，以随机选择一个值。

```jinja
{{ shuffle(["Hello!", "Hi there!", "Welcome!", "Good day!"]) | first }}
```

输出（`string`）：`Welcome!`

### 打乱独立的参数

您也可以将项目作为独立的参数传入，而不是作为列表传入。

```jinja
{{ shuffle("red", "green", "blue") }}
```

输出（`list`）：`["green", "red", "blue"]`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [展平嵌套列表：flatten](/home-assistant/template-functions/flatten/) - 将嵌套列表展平为单个扁平列表。




- [转换为集合：set](/home-assistant/template-functions/set/) - 将可迭代对象转换为集合，去除重复值。
