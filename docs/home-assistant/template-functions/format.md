---
title: Printf 风格的字符串格式化：format
function_name: format
description: 使用 %s、%d、%f 等 printf 风格的占位符格式化字符串。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: strings
return_type: string
limited: true
since: 0.7
related_functions:
  - replace
  - truncate
search: false
---

# Printf 风格的字符串格式化：format

`format` 过滤器对模板字符串应用 printf 风格的字符串格式化，将 `%s`（字符串）、`%d`（整数）和 `%f`（浮点数）等占位符替换为提供的值。这与许多编程语言中使用的格式化风格相同。
当你想构建一个在特定位置插入多个动态值的格式化字符串时，这非常有用。例如，你可能希望用传感器名称及其值来格式化通知消息，或者创建一个将数字格式化为特定小数位数的显示字符串。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ "Hello %s, you have %d messages" | format("Alice", 5) }}
```

输出（`string`）：`Hello Alice, you have 5 messages`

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
format(
    value: str,
    *args: Any,
    **kwargs: Any,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

- **`value`**（`string`，必需）：包含 printf 风格占位符的格式化字符串，例如 `%s`（字符串）、`%d`（整数）或 `%f`（浮点数）。
- **`args`**（`any`，必需）：按顺序插入到占位符中的值。

## 格式化数字

整数使用 `%d`，浮点数使用 `%f`。你可以使用 `%.Nf` 控制小数位数。

**将浮点数格式化为一位小数**

```jinja
{{ "Temperature: %.1f degrees" | format(22.456) }}
```

输出（`string`）：`Temperature: 22.5 degrees`

## 注意事项

- 使用的是 printf 风格的说明符，而不是 Python f-string 或 `{0}` 位置占位符。
- 类型必须匹配：`%d` 与非整数一起使用会引发错误。请先使用 [`int`](/home-assistant/template-functions/int/) 或 [`float`](/home-assistant/template-functions/float/) 进行转换。
- 输出中的字面百分号需要在格式化字符串中使用 `%%`。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 使用传感器数据构建通知消息

创建一个组合多个传感器值的格式化通知消息。

```jinja
{{
  "The %s is %.1f°C with %d%% humidity"
  | format("living room", 22.5, 65)
}}
```

输出（`string`）：`The living room is 22.5°C with 65% humidity`

### 格式化带前导零的数字

使用 `%03d` 为数字填充前导零。

```jinja
{{ "Sensor ID: S-%03d" | format(7) }}
```

输出（`string`）：`Sensor ID: S-007`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [替换字符串中的内容：replace](/home-assistant/template-functions/replace/) - 将子字符串的所有出现替换为另一个字符串。




- [将文本截断到指定长度：truncate](/home-assistant/template-functions/truncate/) - 将字符串截断到给定长度，如果字符串被缩短则追加省略号。
