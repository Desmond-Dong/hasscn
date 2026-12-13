---
title: 对字典排序：dictsort
function_name: dictsort
description: 按字典的键或值对字典排序，返回键/值对列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: list
limited: true
since: 0.7
related_functions:
  - sort
  - items
  - groupby
search: false
---

# 对字典排序：dictsort

`dictsort` 过滤器对字典进行排序，并按排序后的顺序返回 `(key, value)` 元组的列表。默认情况下，它按键以升序排序，但你也可以改为按值排序、控制大小写敏感性，以及反转排序方向。

当你希望以可预测的顺序显示或处理字典数据时，这很有用。例如，你可能有一个由 实体 属性组成的字典，想按名称的字母顺序显示它们；或者你可能想对一个房间名称到温度的映射进行排序，让最暖的房间排在最前面。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ {"b": 2, "a": 1, "c": 3} | dictsort }}
```

输出（`list`）：`[('a', 1), ('b', 2), ('c', 3)]`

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
dictsort(
    value: dict,
    case_sensitive: bool = False,
    by: str = "key",
    reverse: bool = False,
) -> list[tuple]
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`map`，必需）：要排序的字典。
- **`case_sensitive`**（`boolean`，可选，默认 `false`）：排序是否应区分大小写。默认为 `false`，即大写和小写字母被视为相同。
- **`by`**（`string`，可选，默认 `"key"`）：是按 `key` 还是按 `value` 排序。默认为 `key`。
- **`reverse`**（`boolean`，可选，默认 `false`）：如果为 `true`，则按降序排序。默认为 `false`。

## 按值排序

按字典条目的值而不是键进行排序。

```jinja
{{
  {"kitchen": 22.5, "bedroom": 19.8, "living_room": 21.3}
  | dictsort(by="value")
}}
```

输出（`list`）：`[('bedroom', 19.8), ('living_room', 21.3), ('kitchen', 22.5)]`

## 反转排序顺序

按降序排序，以便先看到最高的值。

```jinja
{{
  {"kitchen": 22.5, "bedroom": 19.8, "living_room": 21.3}
  | dictsort(by="value", reverse=true)
}}
```

输出（`list`）：`[('kitchen', 22.5), ('living_room', 21.3), ('bedroom', 19.8)]`

## 须知

- 返回的是 `(key, value)` 元组的列表，而不是字典。使用 `result[0][0]` 访问第一个键。
- 默认不区分大小写，这与 [`sort`](/home-assistant/template-functions/sort/) 不同。传入 `case_sensitive=true` 以匹配精确大小写。
- 对混合类型的值（字符串和数字混在一起）排序会引发错误。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 显示排序后的实体属性

按字母顺序排序并显示传感器的所有属性。

```jinja
{% for key, value in state_attr("sensor.weather", "forecast")[0] | dictsort %}
  {{ key }}: {{ value }}
{% endfor %}
```

输出（`string`）：

```text
condition: sunny
temperature: 24
wind_speed: 12
```

### 查找最暖的房间

按值降序对温度映射排序，并选取第一条条目。

```jinja
{% set temps = {"Kitchen": 22.5, "Bedroom": 19.8, "Living room": 21.3} %}
{% set sorted = temps | dictsort(by="value", reverse=true) %}
The warmest room is {{ sorted[0][0] }} at {{ sorted[0][1] }}°C
```

输出（`string`）：`The warmest room is Kitchen at 22.5°C`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [排序列表：sort](/home-assistant/template-functions/sort/) - 对列表中的项目进行排序，支持基于属性的排序和反向排序。




- [获取字典键/值对：items](/home-assistant/template-functions/items/) - 以元组列表的形式返回字典中的键/值对。




- [按属性对项目分组：groupby](/home-assistant/template-functions/groupby/) - 按共同属性对项目列表进行分组，生成 (grouper, list) 对的列表。
