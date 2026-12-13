---
title: 将文本截断到指定长度：truncate
function_name: truncate
description: 将字符串截断到给定长度，如果字符串被缩短则追加省略号。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: strings
return_type: string
limited: true
since: 0.7
related_functions:
  - wordwrap
  - trim
search: false
---

# 将文本截断到指定长度：truncate

`truncate` 过滤器将字符串缩短到指定的最大长度，如果字符串被截断，则追加一个结尾标记（默认为 `...`）。默认情况下，它会尽量在单词边界处断开，以免单词被切成两半。
当您需要限制文本长度以便在通知、仪表盘卡片或其他空间有限的场景中显示时，这非常有用。例如，提供长描述或错误信息的 传感器可以被截断到可管理的长度，以免超出显示范围。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ "This is a very long string that should be truncated" | truncate(20) }}
```

输出（`string`）：`This is a very...`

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
truncate(
    value: str,
    length: int = 255,
    killwords: bool = False,
    end: str = "...",
    leeway: int = 5,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`string`，必需）：要截断的字符串。
- **`length`**（`integer`，可选，默认 `255`）：输出字符串的最大长度，包括结尾标记。默认为 `255`。
- **`killwords`**（`boolean`，可选，默认 `false`）：如果为 `true`，单词可能会在精确长度处被切成两半。如果为 `false`（默认值），字符串会在长度限制之前的最后一个单词边界处截断。
- **`end`**（`string`，可选，默认 `"..."`）：文本被截断时追加的字符串。默认为 `...`。
- **`leeway`**（`integer`，可选，默认 `5`）：如果字符串仅比长度限制长出这么多字符，则不会被截断。默认为 `5`。

## 在精确长度处截断

将 `killwords` 设置为 `true`，即可在精确的字符位置截断，即使该位置位于单词中间。

**在精确长度处截断**

```jinja
{{ "Hello beautiful world" | truncate(12, true) }}
```

输出（`string`）：`Hello bea...`

## 自定义结尾标记

使用不同的结尾标记代替默认的省略号。

**自定义结尾标记**

```jinja
{{ "A very long status message here" | truncate(20, end=" [more]") }}
```

输出（`string`）：`A very long [more]`

## 需要知道的事项

- `length` 限制包含结尾标记。使用默认的 `...` 截断到 20 个字符时，您将得到 17 个字符的文本加上三个点的结尾。
- 距离限制在 `leeway` 个字符以内的字符串将原样返回。如果您希望每次都严格截断，请设置 `leeway=0`。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 缩短通知消息

截断较长的传感器消息，使其适合移动通知显示。

```jinja
{{ states("sensor.error_log") | truncate(80) }}
```

输出（`string`）：

```text
Connection timed out while attempting to reach the remote server.
Please check...
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [按行宽换行文本：wordwrap](/home-assistant/template-functions/wordwrap/) - 通过插入换行符，将文本按给定的行宽进行换行。




- [去除空白字符：trim](/home-assistant/template-functions/trim/) - 去除字符串开头和结尾的空白字符（或指定字符）。
