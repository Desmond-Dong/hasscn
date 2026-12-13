---
title: 获取设备的实体：device_entities
function_name: device_entities
description: 返回与给定设备关联的实体 ID 列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: device
return_type: list of strings
limited: true
since: 2021.11
related_functions:
  - device_id
  - device_name
  - device_attr
  - is_device_attr
search: false
---

# 获取设备的实体：device_entities

`device_entities` 模板函数返回属于给定 设备 的 实体 ID 列表。传入设备 ID，它就会给出 Home Assistant 中与该设备关联的所有实体。

当你需要处理单个设备提供的所有实体时，这很有用。例如，智能插座可能提供一个开关实体、一个能耗传感器和一个信号强度传感器。借助 `device_entities`，你可以一次遍历所有这些实体。你可以用它检查设备上的任何实体是否不可用、为特定设备构建摘要卡片，或查找某个硬件上的所有传感器。

:::tip
[![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 中的设备页面会列出属于该设备的所有实体。当你需要在模板表达式中使用该列表时，请使用 `device_entities()`。
:::

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ device_entities("a1b2c3d4e5f6a1b2c3d4e5f6") }}
```

输出（`list`）：

```text
[
  "switch.smart_plug",
  "sensor.smart_plug_energy",
  "sensor.smart_plug_signal",
]
```

**作为过滤器**

```jinja
{{ "a1b2c3d4e5f6a1b2c3d4e5f6" | device_entities }}
```

输出（`list`）：

```text
[
  "switch.smart_plug",
  "sensor.smart_plug_energy",
  "sensor.smart_plug_signal",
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
device_entities(
    device_id: str,
) -> list[str]
```

### 函数参数

可以向此函数提供以下参数。

- **`device_id`**（`string`，必需）：设备的 ID。你可以使用 [`device_id`](/home-assistant/template-functions/device_id/) 函数搭配实体 ID 或设备名称来查找设备 ID。

## 注意事项

- 当设备 ID 不匹配时，返回空列表。它不会引发错误。
- 只接受设备 ID，不接受实体 ID 或设备名称。请先使用 [`device_id`](/home-assistant/template-functions/device_id/) 解析这些内容。
- 结果中包含隐藏实体，但不包含已禁用实体。有关区别，请参阅[隐藏实体与已禁用实体](/home-assistant/docs/configuration/customizing-entities/#hidden-versus-disabled-entities)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 统计设备上的实体数量

了解特定设备注册了多少个实体。

```jinja
{{ device_entities("a1b2c3d4e5f6a1b2c3d4e5f6") | count }}
```

输出（`integer`）：`3`

### 检查设备上的任何实体是否不可用

这会检查属于某个设备的任何实体当前是否处于不可用状态。适用于监控设备健康状况。

```jinja
{{
  device_entities("a1b2c3d4e5f6a1b2c3d4e5f6")
  | select("is_state", "unavailable")
  | list
  | count > 0
}}
```

输出（`boolean`）：`false`

### 获取设备上的所有传感器实体

将设备的实体筛选为仅包含传感器。

```jinja
{{
  device_entities("a1b2c3d4e5f6a1b2c3d4e5f6")
  | select("match", "sensor.")
  | list
}}
```

输出（`list`）：

```text
[
  "sensor.smart_plug_energy",
  "sensor.smart_plug_signal",
]
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取设备 ID：device_id](/home-assistant/template-functions/device_id/) - 返回给定实体 ID 或设备名称对应的设备 ID。




- [获取设备名称：device_name](/home-assistant/template-functions/device_name/) - 根据设备 ID 或实体 ID 返回设备名称。




- [获取设备属性：device_attr](/home-assistant/template-functions/device_attr/) - 返回设备中特定属性的值。




- [测试设备属性：is_device_attr](/home-assistant/template-functions/is_device_attr/) - 测试设备的特定属性是否具有给定的值。
