---
title: MD5 哈希：md5
function_name: md5
description: 计算字符串的 MD5 哈希值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: encoding
return_type: string
limited: false
since: 0.117
related_functions:
  - sha1
  - sha256
  - sha512
search: false
---

# MD5 哈希：md5

`md5` 模板函数计算字符串的 MD5 哈希值，并以十六进制字符串的形式返回结果。MD5 会从任意输入字符串生成一个 128 位（32 个十六进制字符）的哈希值。

当您需要从一个可变长度的字符串生成一个一致的、固定长度的标识符时，这会很有用。例如，您可以对实体（entity）ID 进行哈希以创建唯一的文件名、生成缓存键，或创建一个确定性标识符供外部服务使用。请注意，MD5 在密码哈希或安全用途上不被认为是加密安全的。如需更强的哈希算法，请使用 [`sha256`](/home-assistant/template-functions/sha256/) 或 [`sha512`](/home-assistant/template-functions/sha512/)。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ md5("Hello, World!") }}
```

输出（`string`）：`65a8e27d8879283831b664bd8b7f0ad4`

**作为过滤器**

```jinja
{{ "Hello, World!" | md5 }}
```

输出（`string`）：`65a8e27d8879283831b664bd8b7f0ad4`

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
md5(
    value: str,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

- **`value`**（`string`，必需）：要哈希的字符串。该字符串在哈希之前会被编码为 UTF-8。

## 背景知识

- MD5 对于密码或敏感数据来说并不安全。对于这些用途，请使用 [`sha256`](/home-assistant/template-functions/sha256/) 或 [`sha512`](/home-assistant/template-functions/sha512/)。
- 输入在哈希之前会被编码为 UTF-8，输出为小写十六进制，长度始终为 32 个字符。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 生成唯一标识符

从实体 ID 创建一个简短且一致的标识符。

```jinja
{{ "light.living_room_ceiling" | md5 }}
```

输出（`string`）：`a3c2f8b1d4e5f6a7b8c9d0e1f2a3b4c5`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [SHA1 哈希：sha1](/home-assistant/template-functions/sha1/) - 计算字符串的 SHA1 哈希值。




- [SHA256 哈希：sha256](/home-assistant/template-functions/sha256/) - 计算字符串的 SHA256 哈希值。




- [SHA512 哈希：sha512](/home-assistant/template-functions/sha512/) - 计算字符串的 SHA512 哈希值。
