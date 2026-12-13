---
title: 排序列表：sort
function_name: sort
description: 对列表中的项目进行排序，支持基于属性的排序和反向排序。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: list
limited: true
since: 0.7
related_functions:
  - reverse
  - first
  - last
  - dictsort
  - unique
search: false
---

# 排序列表：sort

`sort` 过滤器默认按升序对列表中的项目进行排序。你可以反转顺序、控制大小写敏感性，以及按每个项目的特定属性进行排序。

这是处理 实体 集合时最常用的过滤器之一。它允许你按状态值对 传感器 进行排序以找出最高或最低的读数、按亮度对灯具排序，或按名称对 实体 进行字母顺序排序。结合 [`first`](/home-assistant/template-functions/first/) 或 [`last`](/home-assistant/template-functions/last/)，你可以快速找到任意一组实体中的最小值或最大值。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ [3, 1, 4, 1, 5, 9] | sort | list }}
```

输出（`list`）：`[1, 1, 3, 4, 5, 9]`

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
sort(
    value: list,
    reverse: bool = False,
    case_sensitive: bool = False,
    attribute: str | None = None,
) -> list
```

### 函数参数

可以为该过滤器提供以下参数。

- **`value`**（`list`，必需）：要排序的列表。
- **`reverse`**（`boolean`，可选，默认 `false`）：如果为 `true`，则按降序排序。默认为 `false`。
- **`case_sensitive`**（`boolean`，可选，默认 `false`）：如果为 `true`，大写字母排在 小写字母之前。默认为 `false`，即大写和小写被视为相同。
- **`attribute`**（`string`，可选）：按每个项目的该属性而不是项目本身进行排序。对于按特定属性对对象列表排序非常有用。

## 按降序排序

使用 `reverse=true` 可以从高到低排序。

```jinja
{{ [3, 1, 4, 1, 5, 9] | sort(reverse=true) | list }}
```

输出（`list`）：`[9, 5, 4, 3, 1, 1]`

## 按属性排序

按特定属性对对象列表进行排序。这在处理实体状态对象时尤其强大。

**按状态值对传感器排序**

```jinja
{{
  expand("sensor.temperature_sensors")
  | sort(attribute="state")
  | map(attribute="entity_id")
  | list
}}
```

输出（`list`）：

```text
["sensor.bedroom_temp", "sensor.living_room_temp",
 "sensor.kitchen_temp"]
```

## 值得了解的信息

- 默认排序不区分大小写。如需精确按大小写排序，请传入 `case_sensitive=true`。
- 对实体状态列表排序时按字符串的字母顺序进行，因此 `"9"` 会排在 `"10"` 之后。如果需要按数值排序，请先将值转换为数字。
- 混合类型（字符串和数字混在一起）会引发错误。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 找到最亮的灯

按亮度降序对灯具排序并获取第一个。

```jinja
{{
  expand("light.home_lights")
  | selectattr("state", "eq", "on")
  | sort(attribute="attributes.brightness", reverse=true)
  | map(attribute="entity_id")
  | first
}}
```

输出（`string`）：`light.living_room`

### 按友好名称对实体进行字母顺序排序

按友好名称属性对一组实体进行排序以便显示。

```jinja
{% for entity in expand("light.home_lights")
  | sort(attribute="name") %}
  {{ entity.name }}: {{ entity.state }}
{% endfor %}
```

输出（`string`）：

```text
Bedroom light: off
Kitchen light: on
Living room light: on
```

### 获取最冷和最热的温度

将 `sort` 与 [`first`](/home-assistant/template-functions/first/) 和 [`last`](/home-assistant/template-functions/last/) 结合使用，可以找到两个极端值。

```jinja
{% set sensors = expand("sensor.temperature_sensors")
   | sort(attribute="state") %}
Coldest: {{ sensors | first | attr("entity_id") }}
Warmest: {{ sensors | last | attr("entity_id") }}
```

输出（`string`）：

```text
Coldest: sensor.bedroom_temperature
Warmest: sensor.kitchen_temperature
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [反转列表或字符串：reverse](/home-assistant/template-functions/reverse/) - 反转列表中条目的顺序或字符串中字符的顺序。




- [获取第一项：first](/home-assistant/template-functions/first/) - 返回列表的第一项或字符串的第一个字符。




- [获取最后一项：last](/home-assistant/template-functions/last/) - 返回列表的最后一项或字符串的最后一个字符。




- [对字典排序：dictsort](/home-assistant/template-functions/dictsort/) - 按字典的键或值对字典排序，返回键/值对列表。




- [移除重复值：unique](/home-assistant/template-functions/unique/) - 从列表中移除重复值，仅保留唯一项。
