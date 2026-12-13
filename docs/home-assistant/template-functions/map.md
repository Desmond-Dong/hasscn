---
title: 转换列表项：map
function_name: map
description: 对列表中的每个项目应用过滤器，或从每个项目中提取属性。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: iterable
limited: true
since: 0.7
related_functions:
  - select
  - selectattr
  - expand
  - sort
search: false
---

# 转换列表项：map

`map` 过滤器对列表中的每一项应用一种转换并返回结果。它主要有两种使用方式：使用 `attribute=` 从每一项中提取属性，或者通过将过滤器名称作为字符串传入来对每一项应用另一个过滤器。这是标准的 Jinja `map` 过滤器。你可以按名称传入任何过滤器，包括 Home Assistant 添加的过滤器，例如 `as_datetime`。

这是 Home Assistant 模板中使用最频繁的过滤器之一。你几乎可以在每一个处理 实体 集合的模板中找到它。`attribute=` 形式从 [`expand`](/home-assistant/template-functions/expand/) 返回的实体状态对象中提取诸如 `.state`、`.entity_id` 或 `.name` 之类的值。过滤器形式则允许你对列表中的每一项应用诸如 [`float`](/home-assistant/template-functions/float/)、[`int`](/home-assistant/template-functions/int/) 或 [`round`](/home-assistant/template-functions/round/) 之类的转换，从而构建出将原始实体数据转换为有用结果的过滤器链。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ expand("sensor.temperature_sensors") | map(attribute="state") | list }}
```

输出（`list`）：`["21.5", "19.8", "22.3"]`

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
map(
    value: list,
    *args: str,
    attribute: str | int | None = None,
    default: Any = None,
) -> iterable
```

### 函数参数

可以为该过滤器提供以下参数。

- **`value`**（`list`，必需）：需要进行转换的项的列表。
- **`args`**（`string`，可选）：提取属性时省略此参数。应用过滤器时，将过滤器名称作为字符串传入（例如 [`float`](/home-assistant/template-functions/float/)、[`int`](/home-assistant/template-functions/int/)、[`upper`](/home-assistant/template-functions/upper/)），后面可以选择性地跟上该过滤器的参数。
- **`attribute`**（`string`，可选）：要从每一项中提取的属性名称。支持使用点号表示法访问嵌套属性（例如 `attributes.brightness`）。也可以使用数字作为索引，例如 `0` 或 `"items.0"`。
- **`default`**（`any`，可选）：当某一项不具有指定属性时使用的默认值。它不会替换已存在但被设置为 `None` 的属性。仅与 `attribute=` 一起使用。

## 从每一项中提取属性

使用 `attribute=` 从列表中的每一项提取特定属性。

**从展开的分组中获取实体 ID**

```jinja
{{
  expand("light.home_lights")
  | map(attribute="entity_id")
  | list
}}
```

输出（`list`）：`["light.bedroom", "light.kitchen", "light.living_room"]`

## 对每一项应用过滤器

将过滤器名称作为字符串传入，即可将其应用于列表中的每一项。

**将字符串值转换为浮点数**

```jinja
{{
  ["21.5", "19.8", "22.3"]
  | map("float")
  | list
}}
```

输出（`list`）：`[21.5, 19.8, 22.3]`

## 嵌套属性访问

使用点号表示法访问嵌套属性。

**获取所有已开启的灯的亮度**

```jinja
{{
  expand("light.home_lights")
  | selectattr("state", "eq", "on")
  | map(attribute="attributes.brightness")
  | list
}}
```

输出（`list`）：`[255, 128, 64]`

## 需要了解的事项

- 返回的是一个可迭代对象，而不是列表。在与 [`length`](/home-assistant/template-functions/length/)、[`first`](/home-assistant/template-functions/first/) 一起使用或循环两次之前，请先添加 [`| list`](/home-assistant/template-functions/list/)。
- `attribute=` 用于提取属性；将过滤器名称作为第一个位置参数传入，则会将该过滤器应用于每一项。只能使用其中之一，不能同时使用。
- 除非你传入 `default=`，否则缺失的属性将为未定义。发生这种情况时，Home Assistant 会记录一条警告。
- `default=` 只会替换缺失的属性。要同时替换 `None` 值，请添加 `| map("default", 0, true)`。
- `map("float")` 在遇到诸如 `unavailable` 之类的状态时会引发错误。为避免这种情况，请传入一个默认值：`map("float", 0)`。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 计算某个分组的平均温度

提取状态值，转换为浮点数，然后计算平均值。

```jinja
{{
  expand("sensor.temperature_sensors")
  | map(attribute="state")
  | map("float")
  | average
}}
```

输出（`float`）：`21.2`

### 获取分组中所有实体的友好名称

```jinja
{{
  expand("light.home_lights")
  | map(attribute="name")
  | list
}}
```

输出（`list`）：`["Bedroom light", "Kitchen light", "Living room light"]`

### 将 map 与 round 串联以实现整洁显示

通过串联多个 `map` 调用来应用多种转换。

```jinja
{{
  expand("sensor.temperature_sensors")
  | map(attribute="state")
  | map("float")
  | map("round", 1)
  | list
}}
```

输出（`list`）：`[21.5, 19.8, 22.3]`

### 对列表应用字符串过滤器

使用 `map` 对每一项应用字符串转换。

```jinja
{{
  ["hello", "world", "template"]
  | map("upper")
  | list
}}
```

输出（`list`）：`["HELLO", "WORLD", "TEMPLATE"]`

### 为已关闭的灯提供默认值

处于关闭状态的灯，其 `brightness` 属性会被设置为 `None`。由于该属性存在，`default=` 不会替换它。请改用 `default` 过滤器，并将 `true` 作为第二个参数，以替换 `None` 值。

**已关闭的灯的亮度以 0 表示**

```jinja
{{
  expand("light.home_lights")
  | map(attribute="attributes.brightness")
  | map("default", 0, true)
  | list
}}
```

输出（`list`）：`[255, 0, 128]`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [按测试筛选条目：select](/home-assistant/template-functions/select/) - 筛选列表，仅保留通过给定测试的条目。




- [按属性筛选条目的测试：selectattr](/home-assistant/template-functions/selectattr/) - 筛选列表，仅保留指定属性通过测试的条目。




- [将组展开为实体：expand](/home-assistant/template-functions/expand/) - 将组和地理位置区域展开为单个实体状态对象的列表。




- [排序列表：sort](/home-assistant/template-functions/sort/) - 对列表中的项目进行排序，支持基于属性的排序和反向排序。
