---
title: 获取区域中的设备：area_devices
function_name: area_devices
description: 返回与给定区域关联的设备 ID 列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: area
return_type: list
limited: true
since: 2021.11
related_functions:
  - area_entities
  - areas
  - area_id
  - area_name
search: false
---

# 获取区域中的设备：area_devices

`area_devices` 模板函数返回属于给定区域的设备 ID 列表。您可以通过区域名称或其内部 ID 来指定区域。虽然 [`area_entities`](/home-assistant/template-functions/area_entities/) 为您提供单个实体的 ID，但 `area_devices` 为您提供设备本身。

当您需要在设备层面而非实体层面进行操作时，这非常有用。例如，您可能想统计一个房间里有多少物理设备、检查某个特定设备是否已分配给某个区域，或者遍历所有设备以查找它们的属性。每个设备可以拥有多个实体，因此同一区域的设备列表通常比实体列表更短。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ area_devices("Living Room") }}
```

输出（`list`）：

```text
[
  "a1b2c3d4e5f6a1b2c3d4e5f6",
  "f6e5d4c3b2a1f6e5d4c3b2a1",
]
```

**作为过滤器**

```jinja
{{ "Living Room" | area_devices }}
```

输出（`list`）：

```text
[
  "a1b2c3d4e5f6a1b2c3d4e5f6",
  "f6e5d4c3b2a1f6e5d4c3b2a1",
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
area_devices(
    area_name_or_id: str,
) -> list[str]
```

### 函数参数

可以为该函数提供以下参数。

- **`area_name_or_id`**（`string`，必需）：区域的名称或 ID。您可以在 [![Open **Settings** > **Areas, labels & zones** in your Home Assistant instance.](https://my.home-assistant.io/badges/areas.svg)](https://my.home-assistant.io/redirect/areas/) 中查找区域 ID。

## 背景知识

- 当区域没有设备或名称不匹配时，返回一个空列表。它不会抛出错误。
- 一个设备只能属于一个区域。直接分配给某个区域但未通过设备分配的实体不包含在此列表中。
- 该列表包含的是设备 ID，而不是实体 ID。使用 [`device_entities`](/home-assistant/template-functions/device_entities/) 可以获取每个设备的实体。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 统计一个房间中有多少设备

了解某个区域中分配了多少物理设备。

```jinja
{{ area_devices("Kitchen") | count }}
```

输出（`integer`）：`5`

### 获取区域中每个设备的名称

遍历区域中的所有设备，并使用 [`device_name`](/home-assistant/template-functions/device_name/) 显示它们的名称。

```jinja
{% for device_id in area_devices("Living Room") %}
  {{ device_name(device_id) }}
{% endfor %}
```

### 检查区域中是否有设备有固件更新

将 `area_devices` 与实体查询结合使用，查看房间中是否有设备有待处理的更新。

```jinja
{{
  area_devices("Office")
  | map("device_entities")
  | sum(start=[])
  | select("match", "update.")
  | select("is_state", "on")
  | list
  | count > 0
}}
```

输出（`boolean`）：`true`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取区域中的实体：area_entities](/home-assistant/template-functions/area_entities/) - 返回与给定区域关联的实体 ID 列表。




- [获取所有区域：areas](/home-assistant/template-functions/areas/) - 返回你的 Home Assistant 实例中所有区域 ID 的列表。




- [获取区域 ID：area_id](/home-assistant/template-functions/area_id/) - 返回给定区域名称、实体 ID 或设备 ID 的区域 ID。




- [获取区域名称：area_name](/home-assistant/template-functions/area_name/) - 根据区域 ID、实体 ID 或设备 ID 返回区域名称。
