---
title: 从 base64 解码：base64_decode
function_name: base64_decode
description: 解码 base64 编码的字符串。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: encoding
return_type: string
limited: false
since: 0.117
related_functions:
  - base64_encode
search: false
---

# 从 base64 解码：base64_decode

`base64_decode` 过滤器接收一个 base64 编码的字符串，并将其解码回原始形式。默认情况下，它返回一个 UTF-8 字符串，但你可以将编码设置为 `none` 以获取原始字节。

当你从外部服务或 传感器 接收 base64 编码的数据时，这非常有用。例如，某些 MQTT 消息包含 base64 编码的负载，某些 API 以 base64 格式返回数据，或者你可能收到需要解码的编码凭据。可选的 `encoding` 参数让你可以控制解码后的字节如何被解释。在处理不是文本字符串的二进制数据时，将其设置为 `none`。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ "SGVsbG8sIFdvcmxkIQ==" | base64_decode }}
```

输出（`string`）：`Hello, World!`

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
value | base64_decode(
    encoding: str | None = "utf-8",
) -> str | bytes
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`string`，必需）：要解码的 base64 编码字符串。
- **`encoding`**（`string`，可选，默认 `"utf-8"`）：将解码后的字节转换为字符串时使用的字符编码。默认为 `utf-8`。设置为 `none` 可返回原始字节而不是字符串。

## 解码为原始字节

将 `encoding` 设置为 `none` 以获取原始字节而不是字符串。当编码的数据不是文本时，这非常有用。

```jinja
{{ "AQIDBA==" | base64_decode(encoding=none) }}
```

输出（`bytes`）：`b'\\x01\\x02\\x03\\x04'`

## 需要了解的信息

- 默认情况下，解码后的字节被解释为 UTF-8。非 UTF-8 的二进制数据会引发错误，除非你传入 `encoding=none`。
- 设置 `encoding=none` 会返回原始字节，它们会以 `b'...'` 前缀显示，并且不能直接与字符串拼接。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 解码 MQTT 负载

解码从 MQTT 主题接收到的 base64 编码消息。

```jinja
{{ states("sensor.mqtt_encoded") | base64_decode }}
```

输出（`string`）：`Temperature: 21.5C`

### 解码并解析 JSON

解码一个包含 JSON 数据的 base64 字符串，然后解析它。

```jinja
{% set decoded = "eyJ0ZW1wIjogMjEuNX0=" | base64_decode %}
{{ decoded | from_json }}
```

输出（`dict`）：`{'temp': 21.5}`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::




## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [编码为 base64：base64_encode](/home-assistant/template-functions/base64_encode/) - 将字符串或字节编码为 base64 字符串。
