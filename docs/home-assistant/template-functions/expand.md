---
title: 将组展开为实体：expand
function_name: expand
description: 将组和地理位置区域展开为单个实体状态对象的列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: state
return_type: list
limited: false
since: 0.117
related_functions:
  - states
  - is_state
  - area_entities
search: false
---

# 将组展开为实体：expand

`expand` 模板函数接受 groups、zones 或实体 ID 列表，并将它们展开为单个 实体 状态对象的扁平列表。如果传入一个组，它会给出属于该组的所有单个实体，并去除重复项。

当您想处理一组实体集合时，这非常有用。例如，您可能有一个温度 传感器 组，并想计算平均值、查找最高读数，或统计有多少个高于阈值。结果包含完整的状态对象，因此您可以访问每个对象上的 `.state`、`.entity_id`、`.attributes` 和 `.last_changed`。

:::tip
[组辅助元素](/home-assistant/integrations/group/) 可以组合实体并公开聚合值（计数、总和、最小值、最大值、平均值），而无需任何模板。当您需要在模板中处理各个实体时，请使用 `expand()`。
:::

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ expand("light.living_room_lights") | map(attribute="entity_id") | list }}
```

输出（`list`）：

```text
[
  "light.living_room_ceiling",
  "light.living_room_lamp",
  "light.living_room_strip",
]
```

**作为过滤器**

```jinja
{{ "light.living_room_lights" | expand | map(attribute="entity_id") | list }}
```

输出（`list`）：

```text
[
  "light.living_room_ceiling",
  "light.living_room_lamp",
  "light.living_room_strip",
]
```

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
expand(
    *args: str | State | list,
) -> list[State]
```

### 函数参数

以下参数可提供给此函数。

- **`args`**（`[string, list]`，必需）：一个或多个实体 ID、状态对象、组，或这些的列表。组会展开为其各个实体。重复项会被移除。

## 须知

- 返回完整的状态对象，而不是实体 ID。添加 `| map(attribute="entity_id")` 以获取 ID。
- 不存在的实体会被静默地从结果中丢弃。
- 结果已去除重复项，但未排序。要按实体 ID 排序，请添加 `| sort(attribute="entity_id")`。
- 组本身不属于结果的一部分，只有其成员属于结果。这也适用于您使用 [组](/home-assistant/integrations/group/) 集成创建的组，例如灯组。
- 一个地理位置区域会展开为该区域中的人员。
- 嵌套组会递归展开，因此最终会得到每一个单独的实体。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 统计一个组中有多少盏灯处于开启状态

```jinja
{{
  expand("light.home_lights")
  | selectattr("state", "eq", "on")
  | list
  | count
}}
```

输出（`integer`）：`5`

### 计算一个组的平均温度

将 `expand` 与 [`average`](/home-assistant/template-functions/average/) 结合使用，以获取一组传感器的平均温度。

```jinja
{{
  expand("sensor.temperature_sensors")
  | map(attribute="state")
  | map("float")
  | average
}}
```

输出（`float`）：`21.3`

### 查找值最高的实体

状态是文本，因此将状态从高到低排序会把 `"9"` 排在 `"21"` 之上。要按值排序，此示例会将每个值（作为数字）与其实体 ID 配对。然后它会将这些配对从高到低排序，并选取第一个。没有数字的传感器（例如不可用的传感器）会被排除。如果没有传感器具有数字，则模板不返回任何内容。

```jinja
{% set sensors = expand("sensor.temperature_sensors")
  | selectattr("state", "is_number") | list %}
{% if sensors %}
{{
  zip(
    sensors | map(attribute="state") | map("float"),
    sensors | map(attribute="entity_id")
  )
  | sort(reverse=true)
  | first
  | last
}}
{% endif %}
```

输出（`string`）：`sensor.kitchen_temperature`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取实体状态：states](/home-assistant/template-functions/states/) - 返回实体的状态值，或让你遍历所有实体状态。




- [测试实体状态：is_state](/home-assistant/template-functions/is_state/) - 测试实体（entity）是否处于特定状态。




- [获取区域中的实体：area_entities](/home-assistant/template-functions/area_entities/) - 返回与给定区域关联的实体 ID 列表。
