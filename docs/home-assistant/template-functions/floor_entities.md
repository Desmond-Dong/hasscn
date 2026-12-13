---
title: 获取楼层上的实体：floor_entities
function_name: floor_entities
description: 返回指定楼层上所有实体的实体 ID 列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: floor
return_type: list
limited: true
since: 2024.1
related_functions:
  - floor_areas
  - floor_id
  - floor_name
  - floors
  - area_entities
search: false
---

# 获取楼层上的实体：floor_entities

`floor_entities` 模板函数返回指定 楼层 上所有 实体 的 ID 列表。你可以通过楼层的名称（例如 _"Ground Floor"_）或其内部 ID 来指定楼层。它会收集分配给该楼层的每个 区域 中的实体，并为你提供一个单一的扁平列表。

当你希望一次处理整个楼层中的所有实体，而不必逐个区域循环时，这会很有用。例如，你可以在就寝时关闭楼上楼层的所有灯光，统计一楼有多少个 传感器 处于活动状态，或者检查某个楼层上是否有任何窗户打开。当你在 Home Assistant 中向楼层添加或移除 设备 和区域时，该列表会自动更新，因此你的 自动化 和 模板 始终保持同步。

:::tip
自动化动作可以通过可视化编辑器以整个楼层为目标，无需模板。当你需要在模板表达式中循环遍历或筛选实体时，请使用 `floor_entities()`。
:::

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ floor_entities("Ground Floor") }}
```

输出（`list`）：

```text
[
  "light.living_room_ceiling",
  "sensor.living_room_temperature",
  "light.kitchen_counter",
  "sensor.kitchen_humidity",
  "light.hallway",
]
```

**作为过滤器**

```jinja
{{ "Ground Floor" | floor_entities }}
```

输出（`list`）：

```text
[
  "light.living_room_ceiling",
  "sensor.living_room_temperature",
  "light.kitchen_counter",
  "sensor.kitchen_humidity",
  "light.hallway",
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
floor_entities(
    floor_id_or_name: str,
) -> list[str]
```

### 函数参数

以下参数可提供给此函数。

- **`floor_id_or_name`**（`string`，必需）：楼层的名称或 ID。你可以在 [![Open **Settings** > **Areas, labels & zones** in your Home Assistant instance.](https://my.home-assistant.io/badges/areas.svg)](https://my.home-assistant.io/redirect/areas/) 中找到楼层 ID。

## 须知

- 没有区域的实体（或其区域未分配到楼层）不会包含在内。
- 结果会汇总该楼层上每个区域中的实体，包括从这些区域中的设备继承的实体。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 统计楼层中处于开启状态的灯光数量

想要知道整个楼层当前有多少盏灯处于开启状态？此示例会将楼层中的实体筛选为灯光，并统计处于开启状态的数量。

```jinja
{{
  floor_entities("Ground Floor")
  | select("match", "light.")
  | select("is_state", "on")
  | list
  | count
}}
```

输出（`integer`）：`3`

### 检查楼层上是否有窗户打开

此示例检查一楼是否有任何窗户传感器当前处于打开状态。它可用作自动化中的 条件，例如，当楼上窗户打开时阻止开启供暖。

```jinja
{{
  floor_entities("First Floor")
  | select("match", "binary_sensor.")
  | select("is_state", "on")
  | list
  | count > 0
}}
```

输出（`boolean`）：`true`

### 关闭楼层上的所有灯光

在 自动化 动作中使用 `floor_entities` 来关闭指定楼层上的所有灯光。这对于会关闭整个楼层的"晚安"例程非常方便。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: light.turn_off
      target:
        entity_id: >
          {{
            floor_entities("First Floor")
            | select("match", "light.")
            | list
          }}
```

</details>

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取楼层上的区域：floor_areas](/home-assistant/template-functions/floor_areas/) - 返回属于给定楼层的区域 ID 列表。




- [获取楼层 ID：floor_id](/home-assistant/template-functions/floor_id/) - 根据给定的楼层名称、区域名称、设备 ID 或实体 ID 返回对应的楼层 ID。




- [获取楼层名称：floor_name](/home-assistant/template-functions/floor_name/) - 根据楼层 ID、区域名称、设备 ID 或实体 ID 返回楼层的名称。




- [获取所有楼层：floors](/home-assistant/template-functions/floors/) - 返回 Home Assistant 实例中所有楼层 ID 的列表。




- [获取区域中的实体：area_entities](/home-assistant/template-functions/area_entities/) - 返回与给定区域关联的实体 ID 列表。
