---
title: 标记为安全 HTML：safe
function_name: safe
description: 将字符串标记为安全 HTML，使后续的 escape 过滤器对其不做更改。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: strings
return_type: string
limited: true
since: 0.7
related_functions:
  - escape
  - forceescape
  - striptags
search: false
---

# 标记为安全 HTML：safe

`safe` 过滤器将字符串标记为安全 HTML。一些模板引擎会自动转义 HTML 字符，而标记为安全的文本会被跳过。

Home Assistant 不会转义模板输出。像 `<` 和 `>` 这样的字符会保持原样，无论是否使用 `safe`。因此，当你直接输出文本时，`safe` 不会改变它。即使不使用它，你也可以包含 HTML 标记，例如粗体文本或换行符。

当模板中稍后的某些内容对安全文本进行不同处理时，`safe` 才会发挥作用。以下是最常见的情况：

- [`escape`](/home-assistant/template-functions/escape/) 过滤器不会更改安全文本。例如，`{{ '<b>x</b>' | escape }}` 会转义标签，但 `{{ '<b>x</b>' | safe | escape }}` 会保留它们。
- 当你使用 `+` 将安全文本与其他文本拼接时，其他文本会被转义。例如，`{{ ('<b>' | safe) + '<i>' }}` 的结果是 `<b>&lt;i&gt;`。
- [`xmlattr`](/home-assistant/template-functions/xmlattr/) 过滤器不会转义属性值中的安全文本。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ "<b>Important</b> message" | safe }}
```

输出（`string`）：`<b>Important</b> message`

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
safe(
    value: str,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

- **`value`**（`string`，必需）：要标记为安全的字符串。

## 了解更多

- Home Assistant 不会转义模板输出。当你直接输出文本时，无论是否使用 `safe`，结果都相同。后续的过滤器和操作，例如 `escape`、`xmlattr` 或使用 `+` 拼接文本，可能会对安全文本进行不同处理。
- 在下游使用 [`forceescape`](/home-assistant/template-functions/forceescape/) 可以重新转义被标记为安全的值。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 在通知中包含 HTML 格式

将字符串标记为安全，以便在 HTML 通知中包含粗体文本。不使用 `safe` 时输出结果相同。

```jinja
{{
  ("<b>Alert:</b> Motion detected in the "
  ~ states("sensor.last_motion_room")) | safe
}}
```

输出（`string`）：`<b>Alert:</b> Motion detected in the living room`

### 在输出中添加换行符

在模板输出中包含 HTML 换行符。不使用 `safe` 时输出结果相同。

```jinja
{{ ("Temperature: 22°C<br>Humidity: 65%") | safe }}
```

输出（`string`）：`Temperature: 22°C<br>Humidity: 65%`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [转义 HTML 字符：escape](/home-assistant/template-functions/escape/) - 转义字符串中的 HTML 特殊字符，使其以字面文本形式显示。




- [强制转义 HTML 字符：forceescape](/home-assistant/template-functions/forceescape/) - 转义 HTML 特殊字符，即使字符串已被标记为安全。




- [去除 HTML 标签：striptags](/home-assistant/template-functions/striptags/) - 从字符串中移除所有 HTML/XML 标签，仅保留文本内容。
