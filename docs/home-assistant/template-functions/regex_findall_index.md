---
title: 查找指定索引处的正则表达式匹配：regex_findall_index
function_name: regex_findall_index
description: 查找正则表达式模式的所有匹配项，并返回指定索引处的匹配。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: regex
return_type: string
limited: true
since: 0.7
related_functions:
  - regex_findall
  - regex_match
  - regex_search
  - regex_replace
search: false
---

# 查找指定索引处的正则表达式匹配：regex_findall_index

`regex_findall_index` 模板过滤器会查找字符串中正则表达式（regex）模式的所有匹配项，并返回指定位置（索引）处的匹配。正则表达式是一种描述你要查找内容的特殊文本模式。此过滤器是使用 [`regex_findall`](/home-assistant/template-functions/regex_findall/) 然后按索引号从列表中选取一个结果的简写方式。

当你知道传感器数值或文本包含多个匹配项，但只需要其中一个特定的匹配时，这会很有用。例如，传感器可能报告"23.5C / 45% humidity"，而你只想要第一个数字（温度）或第二个数字（湿度）。索引从 0 开始表示第一个匹配，1 表示第二个，依此类推。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ "23.5C / 45% humidity" | regex_findall_index("\\d+\\.?\\d*") }}
```

输出（`string`）：`23.5`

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
regex_findall_index(
    value: str,
    find: str = "",
    index: int = 0,
    ignorecase: bool = False,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`string`，必需）：要在其中搜索正则表达式模式匹配项的字符串。
- **`find`**（`string`，必需）：要搜索的正则表达式模式。会找到所有不重叠的匹配项，并返回指定索引处的那个。
- **`index`**（`integer`，可选，默认 `0`）：要返回的匹配项的位置，从 0 开始表示第一个匹配。默认为 0（第一个匹配）。
- **`ignorecase`**（`boolean`，可选，默认 `false`）：设置为 `true` 可使搜索不区分大小写。

## 选择不同的匹配项

使用 `index` 参数来选择你想要的结果中的哪个匹配项。

**第一个和第二个小数**

```jinja
{{
  "10:15 - 23.5C, 11:30 - 24.1C"
  | regex_findall_index("\\d+\\.\\d+", index=0)
}}
{{
  "10:15 - 23.5C, 11:30 - 24.1C"
  | regex_findall_index("\\d+\\.\\d+", index=1)
}}
```

输出（`string`）：

```text
23.5
24.1
```

## 需要了解的信息

- 索引从 0 开始表示第一个匹配项。超出范围的索引会引发错误。
- 返回匹配项的字符串形式。对于数字，请在此之后使用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 进行转换。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 从多部分传感器中提取特定值

当传感器返回包含多个值的组合字符串时，可以提取你需要的那个。

```jinja
{% set state = "Power: 150W | Voltage: 230V | Current: 0.65A" %}
Voltage: {{ state | regex_findall_index("\\d+\\.?\\d*", index=1) }}V
```

输出（`string`）：`Voltage: 230V`

### 获取字符串中的第二个单词

从状态消息中提取第二个首字母大写的单词。

```jinja
{{
  "Status: Device Online Ready"
  | regex_findall_index("[A-Z][a-z]+", index=1)
}}
```

输出（`string`）：`Device`

### 解析格式化日期的组成部分

从格式化的日期字符串中提取特定部分。

```jinja
{% set date_str = "2024-03-15" %}
Month: {{ date_str | regex_findall_index("\\d+", index=1) }}
```

输出（`string`）：`Month: 03`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [查找所有正则表达式匹配：regex_findall](/home-assistant/template-functions/regex_findall/) - 查找字符串中正则表达式模式的所有匹配项，并以列表形式返回。




- [匹配正则表达式模式：regex_match](/home-assistant/template-functions/regex_match/) - 测试字符串是否在开头匹配正则表达式模式。




- [搜索正则表达式模式：regex_search](/home-assistant/template-functions/regex_search/) - 在字符串中的任意位置搜索正则表达式模式。




- [使用正则表达式模式替换：regex_replace](/home-assistant/template-functions/regex_replace/) - 替换字符串中所有匹配正则表达式模式的内容。
