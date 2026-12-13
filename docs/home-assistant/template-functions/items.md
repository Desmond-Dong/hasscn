---
title: 获取字典键/值对：items
function_name: items
description: 以元组列表的形式返回字典中的键/值对。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: list
limited: true
since: 0.7
related_functions:
  - dictsort
  - map
  - combine
search: false
---

# 获取字典键/值对：items

`items` 过滤器将字典中的键/值对作为 `(key, value)` 元组列表返回。这使得可以在模板中遍历字典的条目，并在每次迭代中同时访问键和值。

当您需要遍历 实体 的属性或任何其他字典结构时，此功能非常有用。例如，您可能希望显示 传感器 的所有属性及其值、处理以字典形式存储的配置选项，或者将字典转换为其他格式。它将字典转换为一种可与模板 `for` 循环解包配合使用的格式。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ {"a": 1, "b": 2, "c": 3} | items | list }}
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
items(
    value: dict,
) -> list[tuple]
```

### 函数参数

可以为该过滤器提供以下参数。

- **`value`**（`map`，必需）：要从中提取键/值对的字典。

## 值得了解

- 返回的是由 `(key, value)` 元组组成的可迭代对象，而非列表。在需要计数或重复使用时，请用 [`| list`](/home-assistant/template-functions/list/) 进行包装。
- 顺序取决于字典的构建方式。若要确保排序顺序，请使用 [`dictsort`](/home-assistant/template-functions/dictsort/)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 显示所有实体属性

遍历实体的所有属性并将其显示出来。

```jinja
{% for key, value in states.climate.living_room.attributes | items %}
  {{ key }}: {{ value }}
{% endfor %}
```

输出（`string`）：

```text
current_temperature: 21.5
temperature: 22
friendly_name: Living room
```

### 遍历配置字典

遍历由各项设置组成的字典并逐个显示。

```jinja
{% set config = {"mode": "heat", "target_temp": 22, "fan": "auto"} %}
{% for key, value in config | items %}
  {{ key }} = {{ value }}
{% endfor %}
```

输出（`string`）：

```text
mode = heat
target_temp = 22
fan = auto
```

### 过滤字典条目

将 `items` 与 [`selectattr`](/home-assistant/template-functions/selectattr/) 或条件逻辑结合使用，以过滤字典条目。

```jinja
{% set temps = {"kitchen": 22.5, "bedroom": 19.8, "living_room": 21.3} %}
{% for room, temp in temps | items %}
  {% if temp > 20 %}
    {{ room }}: {{ temp }}°C
  {% endif %}
{% endfor %}
```

输出（`string`）：

```text
kitchen: 22.5°C
living_room: 21.3°C
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [对字典排序：dictsort](/home-assistant/template-functions/dictsort/) - 按字典的键或值对字典排序，返回键/值对列表。




- [转换列表项：map](/home-assistant/template-functions/map/) - 对列表中的每个项目应用过滤器，或从每个项目中提取属性。




- [合并字典：combine](/home-assistant/template-functions/combine/) - 将多个字典合并为一个。
