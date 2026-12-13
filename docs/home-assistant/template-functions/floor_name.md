---
title: 获取楼层名称：floor_name
function_name: floor_name
description: 根据楼层 ID、区域名称、设备 ID 或实体 ID 返回楼层的名称。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: floor
return_type: string
limited: false
since: 2024.1
related_functions:
  - floor_id
  - floor_areas
  - floor_entities
  - floors
  - area_name
search: false
---

# 获取楼层名称：floor_name

`floor_name` 模板函数返回楼层的名称，与 UI 中显示的一致。你可以传入楼层 ID、区域名称或别名、实体 ID 或设备 ID，它会告诉你所属楼层的名称。

这在构建动态消息和通知时特别有用。与其显示像 `ground_floor` 这样技术性的楼层 ID，不如显示你（或消息接收者）能识别的实际名称 _"Ground Floor"_。例如，当漏水传感器触发时，你的通知可以通过查询触发传感器的楼层名称，显示 _"Water detected on the Ground Floor"_。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ floor_name("ground_floor") }}
```

输出（`string`）：`Ground Floor`

**作为过滤器**

```jinja
{{ "ground_floor" | floor_name }}
```

输出（`string`）：`Ground Floor`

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
floor_name(
    lookup_value: str,
) -> str | None
```

### 函数参数

可以为该函数提供以下参数。

- **`lookup_value`**（`string`，必需）：要查询的楼层 ID、区域名称、实体 ID 或设备 ID。返回楼层的名称，如果未找到匹配的楼层则返回 `None`。

## 注意事项

- 当查询值不匹配任何楼层，或区域、实体、设备未分配到楼层时，返回 `None`。
- 它不接受楼层名称或区域 ID。对于区域 ID，请改用区域名称，例如 `floor_name(area_name(area_id))`。
- 实体通过其所属区域获得楼层。如果实体本身没有区域，则使用其设备所属的区域。
- 重命名楼层后名称会随之改变，因此输出可能随时间变化。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 从实体获取楼层名称

通过传入实体的实体 ID，查询传感器所在的楼层。

```jinja
{{ floor_name("sensor.living_room_temperature") }}
```

输出（`string`）：`Ground Floor`

### 在使用触发器楼层的通知中使用

一个常见模式：当传感器触发自动化时，在通知中包含楼层名称。这适用于任何提供 `trigger.entity_id` 的触发器，例如状态触发器或漏水触发器。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        title: >
          {{ floor_name(trigger.entity_id) }}
        message: >
          Alert on {{ floor_name(trigger.entity_id) }}
```

</details>

### 列出所有楼层名称

遍历所有楼层并显示其名称。

```jinja
{% for id in floors() %}
  {{ floor_name(id) }}
{% endfor %}
```

输出（`string`）：

```text
Ground Floor
First Floor
Basement
```

### 显示每个区域的楼层

构建一个摘要，显示每个区域属于哪个楼层，使用 `floor_name` 来解析每个区域对应的人类可读楼层。

```jinja
{% for id in areas() %}
  {{ area_name(id) }}: {{ floor_name(area_name(id)) }}
{% endfor %}
```

输出（`string`）：

```text
Living Room: Ground Floor
Kitchen: Ground Floor
Bedroom: First Floor
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::
















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取楼层 ID：floor_id](/home-assistant/template-functions/floor_id/) - 根据给定的楼层名称、区域名称、设备 ID 或实体 ID 返回对应的楼层 ID。




- [获取楼层上的区域：floor_areas](/home-assistant/template-functions/floor_areas/) - 返回属于给定楼层的区域 ID 列表。




- [获取楼层上的实体：floor_entities](/home-assistant/template-functions/floor_entities/) - 返回指定楼层上所有实体的实体 ID 列表。




- [获取所有楼层：floors](/home-assistant/template-functions/floors/) - 返回 Home Assistant 实例中所有楼层 ID 的列表。




- [获取区域名称：area_name](/home-assistant/template-functions/area_name/) - 根据区域 ID、实体 ID 或设备 ID 返回区域名称。
