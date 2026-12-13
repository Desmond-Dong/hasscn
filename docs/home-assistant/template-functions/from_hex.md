---
title: 将十六进制字符串解码为字节：from_hex
function_name: from_hex
description: 将十六进制字符串解码为字节。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: encoding
return_type: bytes
limited: true
since: 2023.4
related_functions:
  - pack
  - unpack
  - base64_decode
search: false
---

# 将十六进制字符串解码为字节：from_hex

`from_hex` 过滤器将十六进制字符串转换为字节（bytes）对象。输入字符串中的每两个十六进制字符会被转换为一个字节。例如，"48656c6c6f" 会解码为表示 "Hello" 的字节。

在处理以十六进制字符串表示二进制数据的物联网（IoT）设备和协议时，这非常有用。许多 BLE（低功耗蓝牙）传感器、Zigbee 设备和串口协议都以十六进制字符串的形式报告数据。`from_hex` 过滤器将这些十六进制字符串转换为字节，之后你可以使用 [`unpack`](/home-assistant/template-functions/unpack/) 进一步处理以提取数值，或将其解码为文本字符串。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ "48656c6c6f" | from_hex }}
```

输出（`bytes`）：`b'Hello'`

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
value | from_hex() -> bytes
```

### 函数参数

可以为该过滤器提供以下参数。

- **`value`**（`string`，必需）：要解码的十六进制字符串。必须包含偶数个十六进制字符（0-9、a-f、A-F）。

## 背景知识

- 输入必须包含偶数个十六进制字符。长度为奇数的字符串会引发错误。
- 结果是原始字节。可以使用 [`string`](/home-assistant/template-functions/string/) 管道处理为文本，或使用 [`unpack`](/home-assistant/template-functions/unpack/) 处理为数值。
- 输入带有 `0x` 前缀会引发错误；请先去掉前缀。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 将十六进制传感器值解码为整数

使用 [`unpack`](/home-assistant/template-functions/unpack/) 将来自传感器的十六进制字符串转换为整数。

```jinja
{{ "04d2" | from_hex | unpack(">H") }}
```

输出（`integer`）：`1234`

### 将十六进制解码为文本字符串

通过解码得到的字节，将十六进制编码的字符串转换为可读文本。

```jinja
{{ "486f6d65" | from_hex | string }}
```

输出（`string`）：`Home`

### 处理 BLE 广播数据

从以十六进制字符串形式报告数据的 BLE 传感器中提取温度值。前两个字节（4 个十六进制字符）以大端有符号短整型（big-endian signed short）的形式包含温度值。

```jinja
{% set hex_data = states("sensor.ble_advertisement") %}
{{ hex_data[:4] | from_hex | unpack(">h") / 100 }}
```

输出（`float`）：`21.5`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [将值打包为字节：pack](/home-assistant/template-functions/pack/) - 使用 Python struct 格式字符串将值打包为字节。




- [将字节解包为值：unpack](/home-assistant/template-functions/unpack/) - 使用 Python struct 格式字符串将字节解包为一个值。




- [从 base64 解码：base64_decode](/home-assistant/template-functions/base64_decode/) - 解码 base64 编码的字符串。
