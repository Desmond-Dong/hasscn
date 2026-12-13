---
title: 按属性筛选条目的测试：selectattr
function_name: selectattr
description: 筛选列表，仅保留指定属性通过测试的条目。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: iterable
limited: true
since: 0.7
related_functions:
  - rejectattr
  - select
  - reject
  - map
  - expand
search: false
---

# 按属性筛选条目的测试：selectattr

`selectattr` 过滤器遍历对象列表，仅保留指定属性通过给定测试的条目。它是 [`select`](/home-assistant/template-functions/select/) 的基于属性的对应版本：[`select`](/home-assistant/template-functions/select/) 测试条目本身，而 `selectattr` 测试每个条目的属性。

这是 Home Assistant 模板中最常用的过滤器之一。它是筛选 [`expand`](/home-assistant/template-functions/expand/) 返回的 实体 状态对象的主要方式。你可以筛选已开启的灯、超过阈值的传感器、特定区域中的设备，或根据属性匹配任意条件的实体。它非常灵活，出现在绝大多数处理实体集合的模板中。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ expand("light.home_lights")
  | selectattr("state", "eq", "on")
  | map(attribute="entity_id")
  | list
}}
```

输出（`list`）：`["light.kitchen", "light.living_room"]`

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
selectattr(
    value: list,
    attribute: str,
    *args: str,
) -> iterable
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`list`，必需）：要筛选的对象列表。
- **`attribute`**（`string`，必需）：要在每个条目上测试的属性。支持使用点号表示法访问嵌套属性（例如 `attributes.device_class`）。
- **`args`**（`string`，可选）：测试名称及可选参数。如果仅提供属性（不提供测试），则当属性为真值时保留条目。常用测试包括 [`eq`](/home-assistant/template-functions/eq/)、[`ne`](/home-assistant/template-functions/ne/)、[`gt`](/home-assistant/template-functions/gt/)、[`lt`](/home-assistant/template-functions/lt/)、[`ge`](/home-assistant/template-functions/ge/)、[`le`](/home-assistant/template-functions/le/)、[`contains`](/home-assistant/template-functions/contains/)、[`is_state`](/home-assistant/template-functions/is_state/) 和 `in`。

## 按真值筛选

当未指定测试时，如果属性值为真值，则保留条目。

**设置了亮度属性的灯**

```jinja
{{
  expand("light.home_lights")
  | selectattr("attributes.brightness")
  | map(attribute="entity_id")
  | list
}}
```

输出（`list`）：`["light.kitchen", "light.living_room"]`

## 常用测试

### 等于（eq）

**已开启的灯的名称**

```jinja
{{
  expand("light.home_lights")
  | selectattr("state", "eq", "on")
  | map(attribute="name")
  | join(", ")
}}
```

输出（`string`）：`Kitchen light, Living room light`

### 不等于（ne）

**可用的传感器**

```jinja
{{
  expand("sensor.home_sensors")
  | selectattr("state", "ne", "unavailable")
  | map(attribute="entity_id")
  | list
}}
```

输出（`list`）：`["sensor.temperature", "sensor.humidity", "sensor.pressure"]`

### 大于（gt）

**高于 22 的传感器**

```jinja
{{
  expand("sensor.temperature_sensors")
  | selectattr("state", "gt", "22")
  | map(attribute="entity_id")
  | list
}}
```

输出（`list`）：`["sensor.kitchen_temp"]`

## 注意事项

- 返回的是可迭代对象，而不是列表。在与 [`length`](/home-assistant/template-functions/length/)、[`first`](/home-assistant/template-functions/first/)、[`last`](/home-assistant/template-functions/last/) 一起使用或循环两次之前，请先添加 [`| list`](/home-assistant/template-functions/list/)。
- 不指定测试名称时，当属性值为真值时保留条目。零、空字符串和 `None` 被视为假值。
- 数值比较默认按字母顺序比较状态字符串，除非先进行转换。作为字符串，`"9"` 大于 `"10"`。请在比较前应用 `| map(attribute='state') | map('float')`，或使用能即时转换的测试进行筛选。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 统计特定区域中已开启的灯

按状态筛选实体并统计结果数量。

```jinja
{{
  expand("light.home_lights")
  | selectattr("state", "eq", "on")
  | list
  | length
}}
```

输出（`integer`）：`3`

### 按设备类别筛选

使用点号表示法按嵌套属性（如设备类别）进行筛选。

```jinja
{{
  expand("sensor.home_sensors")
  | selectattr("attributes.device_class", "eq", "temperature")
  | map(attribute="entity_id")
  | list
}}
```

输出（`list`）：

```text
["sensor.bedroom_temp", "sensor.kitchen_temp",
 "sensor.living_room_temp"]
```

### 查找状态包含子字符串的实体

使用 [`contains`](/home-assistant/template-functions/contains/) 测试来匹配部分状态值。

```jinja
{{
  expand("media_player.speakers")
  | selectattr("state", "contains", "play")
  | map(attribute="name")
  | join(", ")
}}
```

输出（`string`）：`Living room speaker, Bedroom speaker`

### 链式使用多个 selectattr 过滤器

按顺序应用多个过滤器以缩小结果范围。

**已开启且明亮的灯**

```jinja
{{
  expand("light.home_lights")
  | selectattr("state", "eq", "on")
  | selectattr("attributes.brightness", "gt", 100)
  | map(attribute="name")
  | join(", ")
}}
```

输出（`string`）：`Kitchen light, Living room light`

### 筛选不可用的实体

查找不可用（unavailable）或未知（unknown）的实体。

**需要关注的传感器**

```jinja
{{
  expand("sensor.home_sensors")
  | selectattr("state", "in", ["unavailable", "unknown"])
  | map(attribute="entity_id")
  | list
}}
```

输出（`list`）：`["sensor.outdoor_temp", "sensor.garage_humidity"]`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [按属性测试移除条目：rejectattr](/home-assistant/template-functions/rejectattr/) - 过滤一个列表，移除指定属性通过测试的条目。selectattr 的反向操作。




- [按测试筛选条目：select](/home-assistant/template-functions/select/) - 筛选列表，仅保留通过给定测试的条目。




- [按测试移除条目：reject](/home-assistant/template-functions/reject/) - 过滤列表，移除通过给定测试的条目。与 select 相反。




- [转换列表项：map](/home-assistant/template-functions/map/) - 对列表中的每个项目应用过滤器，或从每个项目中提取属性。




- [将组展开为实体：expand](/home-assistant/template-functions/expand/) - 将组和地理位置区域展开为单个实体状态对象的列表。
