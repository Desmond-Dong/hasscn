---
title: 将值打包为字节：pack
function_name: pack
description: 使用 Python struct 格式字符串将值打包为字节。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: encoding
return_type: bytes
limited: true
since: 2023.4
related_functions:
  - unpack
  - from_hex
  - base64_encode
search: false
---

# 将值打包为字节：pack

`pack` 模板函数使用 Python struct 格式字符串将值转换为 bytes 对象。这与 Python 的 `struct.pack` 函数相同，允许您按照指定的格式将数字和其他值转换为其二进制表示形式。

此函数主要用于物联网（IoT）和底层设备通信。许多物联网 设备 使用二进制协议进行通信，您需要以特定的字节格式发送数据。例如，您可能需要将温度值作为大端序 16 位整数发送到蓝牙设备，或者为连接 MQTT 的微控制器打包命令字节序列。格式字符串遵循 [Python struct 模块语法](https://docs.python.org/3/library/struct.html#format-characters)。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ pack(1234, ">H") }}
```

输出（`bytes`）：`b''\\x04\\xd2''`

**作为过滤器**

```jinja
{{ 1234 | pack(">H") }}
```

输出（`bytes`）：`b''\\x04\\xd2''`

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
pack(
    value: Any,
    format_string: str,
) -> bytes | None
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`any`，必需）：要打包为字节的值。其类型必须与格式字符串所期望的类型匹配（例如，`>H` 需要整数）。
- **`format_string`**（`string`，必需）：描述字节布局的 Python struct 格式字符串。常见格式包括 `>H`（大端序无符号短整型）、`<i`（小端序有符号整型）、`>f`（大端序浮点型）。所有选项请参阅 [Python struct 文档](https://docs.python.org/3/library/struct.html#format-characters)。

## 常用格式字符串

以下是您最常使用的格式字符串。`>` 前缀表示大端序（最高有效字节在前），`<` 表示小端序（最低有效字节在前）。

- `>B`：大端序无符号字节（1 字节）
- `>H`：大端序无符号短整型（2 字节）
- `>I`：大端序无符号整型（4 字节）
- `>f`：大端序浮点型（4 字节）
- `<H`：小端序无符号短整型（2 字节）
- `<i`：小端序有符号整型（4 字节）

## 注意事项

- 值的类型必须与格式说明符匹配，否则打包会失败。`>H` 需要一个介于 0 到 65535 之间的整数。
- 字节序很重要。`>` 是大端序（网络字节序），`<` 是小端序。
- 返回原始字节。若要通过文本通道传输，请与 [`base64_encode`](/home-assistant/template-functions/base64_encode/) 结合使用。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 为 BLE 设备打包温度值

将温度读数打包为大端序 16 位整数，以便传输到低功耗蓝牙（Bluetooth Low Energy）设备。

```jinja
{{
  states("sensor.temperature") | float | round(0) | int
  | pack(">H") | base64_encode
}}
```

输出（`string`）：`ABU=`

### 打包浮点数值

将浮点数打包为其二进制表示形式。

```jinja
{{ 3.14 | pack(">f") }}
```

输出（`bytes`）：`b'@H\\xf5\\xc3'`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [将字节解包为值：unpack](/home-assistant/template-functions/unpack/) - 使用 Python struct 格式字符串将字节解包为一个值。




- [将十六进制字符串解码为字节：from_hex](/home-assistant/template-functions/from_hex/) - 将十六进制字符串解码为字节。




- [编码为 base64：base64_encode](/home-assistant/template-functions/base64_encode/) - 将字符串或字节编码为 base64 字符串。
