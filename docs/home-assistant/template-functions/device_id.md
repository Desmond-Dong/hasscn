---
title: 获取设备 ID：device_id
function_name: device_id
description: 返回给定实体 ID 或设备名称对应的设备 ID。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: device
return_type: string or None
limited: false
since: 2021.11
related_functions:
  - device_entities
  - device_name
  - device_attr
  - is_device_attr
search: false
---

# 获取设备 ID：device_id

`device_id` 模板函数返回与某个实体实体（entity）ID 或设备名称相关联的设备设备（device）ID。如果传入实体 ID，它会查找该实体所属的设备。如果传入设备名称，它会搜索名称完全匹配的设备。如果没有找到匹配的设备，则返回 `None`。

这是大多数与设备相关的模板工作的起点。由于许多设备函数都需要设备 ID，你通常会使用 `device_id` 从更易读的信息中获取该 ID。例如，你可能知道恒温器传感器的实体 ID，但需要设备 ID 才能通过 [`device_attr`](/home-assistant/template-functions/device_attr/) 查询制造商或固件版本。或者，你可能想使用 [`device_entities`](/home-assistant/template-functions/device_entities/) 查找与某个特定传感器位于同一设备上的所有实体。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ device_id("sensor.living_room_temperature") }}
```

输出（`string`）：`a1b2c3d4e5f6a1b2c3d4e5f6`

**作为过滤器**

```jinja
{{ "sensor.living_room_temperature" | device_id }}
```

输出（`string`）：`a1b2c3d4e5f6a1b2c3d4e5f6`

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
device_id(
    entity_id_or_device_name: str,
) -> str | None
```

### 函数参数

可以为该函数提供以下参数。

- **`entity_id_or_device_name`**（`string`，必需）：实体 ID 或设备名称。使用设备名称时，会先匹配你设置的自定义名称，然后回退到默认设备名称。

## 了解更多

- 当没有匹配的设备，或实体不属于任何设备时，返回 `None`。
- 按名称查找需要完全匹配，包括大小写和空格。
- 设置自定义设备名称后，该名称将优先于默认设备名称。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 通过设备名称查找设备 ID

你也可以传入设备名称而不是实体 ID。当你知道设备的名称但不知道其 ID 时，这会非常方便。

```jinja
{{ device_id("Living Room Thermostat") }}
```

输出（`string`）：`a1b2c3d4e5f6a1b2c3d4e5f6`

### 与 device_entities 链式使用以查找同设备的实体

查找与某个已知实体位于同一设备上的所有实体。当你知道设备上的一个实体并想发现其余实体时，这非常有用。

```jinja
{{
  device_id("sensor.living_room_temperature")
  | device_entities
}}
```

输出（`list`）：

```text
[
  "sensor.living_room_temperature",
  "sensor.living_room_humidity",
  "binary_sensor.living_room_battery",
]
```

### 通过实体 ID 获取设备的制造商

将 `device_id` 与 [`device_attr`](/home-assistant/template-functions/device_attr/) 结合使用，从实体 ID 开始查询设备属性。

```jinja
{{
  device_attr(
    device_id("sensor.living_room_temperature"),
    "manufacturer"
  )
}}
```

输出（`string`）：`Aqara`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取设备的实体：device_entities](/home-assistant/template-functions/device_entities/) - 返回与给定设备关联的实体 ID 列表。




- [获取设备名称：device_name](/home-assistant/template-functions/device_name/) - 根据设备 ID 或实体 ID 返回设备名称。




- [获取设备属性：device_attr](/home-assistant/template-functions/device_attr/) - 返回设备中特定属性的值。




- [测试设备属性：is_device_attr](/home-assistant/template-functions/is_device_attr/) - 测试设备的特定属性是否具有给定的值。
