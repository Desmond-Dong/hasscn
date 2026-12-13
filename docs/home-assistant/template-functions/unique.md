---
title: 移除重复值：unique
function_name: unique
description: 从列表中移除重复值，仅保留唯一项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: list
limited: true
since: 0.7
related_functions:
  - set
  - sort
  - select
  - groupby
search: false
---

# 移除重复值：unique

`unique` 过滤器从列表中移除重复值，仅保留每个值的第一次出现。与转换为 [`set`](/home-assistant/template-functions/set/) 不同，`unique` 过滤器会保留条目的原始顺序。你还可以基于每个条目的特定属性进行去重。

当你有一个可能包含重复项的列表，并希望在保持顺序不变的情况下移除重复项时，这非常有用。例如，你可能从多个 实体 收集状态，想知道存在哪些不同的状态；或者你可能合并多个 设备 列表，需要消除重复项。`attribute` 参数在处理对象列表时尤其有用，可以让你按特定属性去重。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ [1, 2, 2, 3, 1, 4] | unique | list }}
```

输出（`list`）：`[1, 2, 3, 4]`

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
unique(
    value: list,
    case_sensitive: bool = False,
    attribute: str | None = None,
) -> list
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`list`，必需）：要移除重复项的列表。
- **`case_sensitive`**（`boolean`，可选，默认 `false`）：如果为 `true`，"On" 和 "on" 将被视为不同的值。默认为 `false`。
- **`attribute`**（`string`，可选）：基于每个条目的此属性进行去重。仅保留每个唯一属性值的第一个条目。

## 按属性去重

基于特定属性对对象列表进行去重，仅保留每个唯一属性值的第一个对象。

**每个唯一状态值对应一个传感器**

```jinja
{{
  expand("sensor.home_sensors")
  | unique(attribute="state")
  | map(attribute="entity_id")
  | list
}}
```

输出（`list`）：`["sensor.kitchen_temp", "sensor.bedroom_temp"]`

## 需要知道的事项

- 与 Python 的标准行为不同，此过滤器默认不区分大小写。如果你希望 `"On"` 和 `"on"` 被视为不同的值，请传入 `case_sensitive=true`。
- 返回一个生成器，因此如果你需要多次遍历结果或直接显示它，请将结果通过 [`list`](/home-assistant/template-functions/list/) 进行管道处理。
- 每个值的第一次出现优先，保留列表的原始顺序。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 查找实体间的不同状态

从一组实体中获取唯一的状态值。

```jinja
{{
  expand("light.home_lights")
  | map(attribute="state")
  | unique
  | list
}}
```

输出（`list`）：`["on", "off"]`

### 对合并后的列表去重

合并来自多个来源的实体时，移除出现多次的实体。

```jinja
{% set list1 = ["light.kitchen", "light.bedroom", "light.hall"] %}
{% set list2 = ["light.bedroom", "light.porch", "light.kitchen"] %}
{{ (list1 + list2) | unique | list }}
```

输出（`list`）：`["light.kitchen", "light.bedroom", "light.hall", "light.porch"]`

### 区分大小写的去重

默认情况下，`unique` 不区分大小写。使用 `case_sensitive=true` 将不同的大小写视为不同的值。

```jinja
{{ ["On", "on", "OFF", "off"] | unique(case_sensitive=true) | list }}
```

输出（`list`）：`["On", "on", "OFF", "off"]`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [转换为集合：set](/home-assistant/template-functions/set/) - 将可迭代对象转换为集合，去除重复值。




- [排序列表：sort](/home-assistant/template-functions/sort/) - 对列表中的项目进行排序，支持基于属性的排序和反向排序。




- [按测试筛选条目：select](/home-assistant/template-functions/select/) - 筛选列表，仅保留通过给定测试的条目。




- [按属性对项目分组：groupby](/home-assistant/template-functions/groupby/) - 按共同属性对项目列表进行分组，生成 (grouper, list) 对的列表。
