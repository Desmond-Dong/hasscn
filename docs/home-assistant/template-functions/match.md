---
title: 测试字符串是否匹配模式：match
function_name: match
description: 模板测试，检查字符串是否在开头匹配正则表达式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - test
category: regex
return_type: boolean
limited: true
since: 0.7
related_functions:
  - search
  - regex_match
  - regex_search
search: false
---

# 测试字符串是否匹配模式：match

`match` 模板测试用于检查字符串是否在开头匹配正则表达式（regex）模式。正则表达式是一种特殊的文本模式，可以描述你要查找的内容，例如"以数字开头"或"以单词 sensor 开头"。作为模板测试，它与 `is` 关键字一起使用，使你的模板读起来更自然。

这在条件语句和 `{% if %}` 块中非常有用，当你想检查某个值是否以特定模式开头时。例如，你可以测试实体（entity）ID 是否以特定域开头，或者传感器值是否以特定前缀开头。由于它是测试而不是过滤器，因此它自然适用于条件表达式。它只检查字符串的开头；如果要查找字符串中任意位置的模式，请使用 [`search`](/home-assistant/template-functions/search/) 测试。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为测试**

```jinja
{% if "light.living_room" is match("light\\.") %}
  It's a light entity
{% endif %}
```

输出（`string`）：`It's a light entity`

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
match(
    value: str,
    find: str = "",
    ignorecase: bool = False,
) -> bool
```

### 函数参数

以下参数可以提供给此函数。

- **`value`**（`string`，必需）：要针对正则表达式模式进行测试的字符串。
- **`find`**（`string`，必需）：要在字符串开头匹配的正则表达式模式。
- **`ignorecase`**（`boolean`，可选，默认 `false`）：设置为 `true` 可使匹配不区分大小写。

## match 与 search 测试的区别

`match` 测试只检查字符串的**开头**。使用 [`search`](/home-assistant/template-functions/search/) 测试可以在字符串的**任意位置**查找模式。

**match 检查开头，search 检查任意位置**

```jinja
{{ "Room: Living Room" is match("Living") }}
{{ "Room: Living Room" is search("Living") }}
```

输出（`boolean`）：

```text
false
true
```

## 需要了解的内容

- 只检查字符串的开头。当模式可能出现在任意位置时，请使用 [`search`](/home-assistant/template-functions/search/)。
- 模式中的字面点号（`.`）必须用反斜杠转义，因为在正则表达式中 `.` 匹配任意字符。
- 默认区分大小写。传入 `ignorecase=true` 可忽略大小写进行匹配。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 在循环中按域过滤实体

在循环中使用 `match` 来仅选择特定域的实体。

```jinja
{% for entity in states if entity.entity_id is match("binary_sensor\\.") %}
  {{ entity.entity_id }}
{% endfor %}
```

### 基于实体模式的条件自动化

在条件中使用 `match` 测试，检查触发实体是否属于特定域。

```jinja
{% if trigger.entity_id is match("sensor\\.temperature_") %}
  Temperature sensor triggered: {{ trigger.entity_id }}
{% endif %}
```

输出（`string`）：`Temperature sensor triggered: sensor.temperature_living_room`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [测试字符串是否包含模式：search](/home-assistant/template-functions/search/) - 检查字符串中任意位置是否包含正则表达式模式的模板测试。




- [匹配正则表达式模式：regex_match](/home-assistant/template-functions/regex_match/) - 测试字符串是否在开头匹配正则表达式模式。




- [搜索正则表达式模式：regex_search](/home-assistant/template-functions/regex_search/) - 在字符串中的任意位置搜索正则表达式模式。
