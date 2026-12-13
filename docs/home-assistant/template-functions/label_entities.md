---
title: 获取带有标签的实体：label_entities
function_name: label_entities
description: 返回被分配了特定标签的实体 ID 列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: label
return_type: list
limited: true
since: 2024.4
related_functions:
  - label_areas
  - label_devices
  - labels
  - label_id
  - label_name
search: false
---

# 获取带有标签的实体：label_entities

`label_entities` 模板函数返回被分配了特定标签的实体 ID 列表。你可以通过标签名称或其内部 ID 来指定标签。这会为你提供所有带有该标签的实体。

当你想要对共享同一标签的一组实体执行操作，而不论它们属于哪个区域或设备时，这会非常有用。例如，如果你将某些传感器标记为 _"Critical"_，你可以使用 `label_entities` 一次性监控它们全部；或者如果你将与能源相关的实体标记为 _"Energy Monitoring"_，你可以构建一个自动包含每个已标记实体的仪表盘。当你为实体添加或移除标签时，该列表会自动更新，因此你的自动化和模板始终保持最新。

:::tip
自动化动作可以通过可视化编辑器按标签定位实体，无需模板。当你需要在模板表达式中循环遍历或筛选实体时，可以使用 `label_entities()`。
:::

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ label_entities("Critical") }}
```

输出（`list`）：

```text
[
  "sensor.living_room_temperature",
  "binary_sensor.front_door",
  "binary_sensor.smoke_detector",
]
```

**作为过滤器**

```jinja
{{ "Critical" | label_entities }}
```

输出（`list`）：

```text
[
  "sensor.living_room_temperature",
  "binary_sensor.front_door",
  "binary_sensor.smoke_detector",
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
label_entities(
    label_id_or_name: str,
) -> list[str]
```

### 函数参数

可以为该函数提供以下参数。

- **`label_id_or_name`**（`string`，必需）：要查找的标签名称或 ID。返回被分配了该标签的实体 ID。你可以在 [![Open **Settings** > **Areas, labels & zones** in your Home Assistant instance.](https://my.home-assistant.io/badges/labels.svg)](https://my.home-assistant.io/redirect/labels/) 中找到标签。

## 了解更多

- 仅返回直接被分配了该标签的实体。应用于设备或区域的标签不会传递到其下属实体。
- 当标签不匹配任何实体时，返回空列表。
- 标签名称中的大小写字母和空格无关紧要。标签 ID 必须完全匹配。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 统计带有特定标签的实体数量

了解有多少实体被标记为给定标签。

```jinja
{{ label_entities("Critical") | count }}
```

输出（`integer`）：`3`

### 检查是否有任何关键实体不可用

监控所有带有特定标签的实体，并报告其中是否有实体不可用。

```jinja
{{
  label_entities("Critical")
  | select("is_state", "unavailable")
  | list
  | count > 0
}}
```

输出（`boolean`）：`false`

### 列出所有已标记实体的状态

显示每个带有给定标签的实体的当前状态。

```jinja
{% for entity_id in label_entities("Energy Monitoring") %}
  {{ state_attr(entity_id, "friendly_name") }}: {{ states(entity_id) }}
{% endfor %}
```

输出（`string`）：

```text
Living Room Power: 120
Kitchen Power: 85
Dryer Power: 2400
```

### 汇总已标记实体的能源使用量

计算所有带有特定标签的实体的总数值。这对于能源监控仪表盘非常有用。

```jinja
{{
  label_entities("Energy Monitoring")
  | map("states")
  | map("float", default=0)
  | sum
}}
```

输出（`float`）：`2605.0`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取带有标签的区域：label_areas](/home-assistant/template-functions/label_areas/) - 返回已分配特定标签的区域 ID 列表。




- [获取带有标签的设备：label_devices](/home-assistant/template-functions/label_devices/) - 返回已分配特定标签的设备 ID 列表。




- [获取所有标签：labels](/home-assistant/template-functions/labels/) - 返回所有标签 ID 的列表，或分配给特定实体、设备或区域的标签。




- [获取标签 ID：label_id](/home-assistant/template-functions/label_id/) - 返回给定标签名称对应的标签 ID。




- [获取标签名称：label_name](/home-assistant/template-functions/label_name/) - 根据标签 ID 返回标签的名称。
