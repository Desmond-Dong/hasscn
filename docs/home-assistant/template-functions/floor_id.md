---
title: 获取楼层 ID：floor_id
function_name: floor_id
description: 根据给定的楼层名称、区域名称、设备 ID 或实体 ID 返回对应的楼层 ID。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: floor
return_type: string
limited: false
since: 2024.1
related_functions:
  - floor_name
  - floor_areas
  - floor_entities
  - floors
  - area_id
search: false
---

# 获取楼层 ID：floor_id

`floor_id` 模板函数根据给定的楼层名称或别名、区域 名称或别名、设备 ID 或 实体 ID，返回唯一的楼层 ID。Home Assistant 中的每个 楼层 都有一个内部 ID，即使重命名楼层，该 ID 也保持不变，此函数可用于查询该 ID。

当您需要将楼层 ID 传递给其他楼层函数（如 [`floor_areas`](/home-assistant/template-functions/floor_areas/) 或 [`floor_entities`](/home-assistant/template-functions/floor_entities/)），或者想了解某个实体、设备或区域属于哪个楼层时，此函数非常有用。例如，您可以在 自动化 中使用它来确定运动 传感器 所在的楼层，然后对该楼层上的所有设备执行操作。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ floor_id("Ground Floor") }}
```

输出（`string`）：`ground_floor`

**作为过滤器**

```jinja
{{ "Ground Floor" | floor_id }}
```

输出（`string`）：`ground_floor`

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
floor_id(
    lookup_value: str,
) -> str | None
```

### 函数参数

可以为该函数提供以下参数。

- **`lookup_value`**（`string`，必需）：要查找的楼层名称、区域名称、实体 ID 或设备 ID。如果给定的是楼层名称，则返回匹配的楼层 ID。如果给定的是区域名称、实体 ID 或设备 ID，则返回该区域、实体或设备所属楼层的楼层 ID。

## 注意事项

- 当查找值不匹配任何楼层，或者区域、实体或设备未分配到任何楼层时，返回 `None`。
- 它不接受楼层 ID 或区域 ID。对于区域 ID，请改为传入区域名称，例如 `floor_id(area_name(area_id))`。
- 名称和别名中的大小写字母和空格无关紧要。例如，`"ground floor"` 匹配楼层 _Ground Floor_。
- 楼层名称会先于区域名称进行检查。如果楼层和区域同名，则返回该楼层的 ID。
- 实体通过其所属区域获得楼层。如果实体本身没有区域，则使用其设备所属的区域。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 查找实体所在的楼层

查找特定实体属于哪个楼层。

```jinja
{{ floor_id("sensor.living_room_temperature") }}
```

输出（`string`）：`ground_floor`

### 查找区域所在的楼层

通过传入区域名称，查找特定区域被分配到哪个楼层。

```jinja
{{ floor_id("Kitchen") }}
```

输出（`string`）：`ground_floor`

### 按楼层对区域分组

将 `floor_id` 与 [`areas`](/home-assistant/template-functions/areas/) 结合使用，以了解每个楼层包含哪些区域。

```jinja
{% for area_id in areas() %}
  {{ area_name(area_id) }} is on {{ floor_name(floor_id(area_name(area_id))) }}
{% endfor %}
```

输出（`string`）：

```text
Living Room is on Ground Floor
Kitchen is on Ground Floor
Bedroom is on First Floor
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取楼层名称：floor_name](/home-assistant/template-functions/floor_name/) - 根据楼层 ID、区域名称、设备 ID 或实体 ID 返回楼层的名称。




- [获取楼层上的区域：floor_areas](/home-assistant/template-functions/floor_areas/) - 返回属于给定楼层的区域 ID 列表。




- [获取楼层上的实体：floor_entities](/home-assistant/template-functions/floor_entities/) - 返回指定楼层上所有实体的实体 ID 列表。




- [获取所有楼层：floors](/home-assistant/template-functions/floors/) - 返回 Home Assistant 实例中所有楼层 ID 的列表。




- [获取区域 ID：area_id](/home-assistant/template-functions/area_id/) - 返回给定区域名称、实体 ID 或设备 ID 的区域 ID。
