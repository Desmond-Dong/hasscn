---
title: 获取标签 ID：label_id
function_name: label_id
description: 返回给定标签名称对应的标签 ID。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: label
return_type: string
limited: false
since: 2024.4
related_functions:
  - label_name
  - label_description
  - labels
  - label_areas
  - label_devices
  - label_entities
search: false
---

# 获取标签 ID：label_id

`label_id` 模板函数返回给定标签名称对应的唯一 标签 ID。Home Assistant 中的每个标签都有一个内部 ID，即使重命名标签，该 ID 也保持不变，此函数可以让您通过人类可读的名称查找该 ID。

当您需要将标签 ID 传递给其他标签函数（例如 [`label_areas`](/home-assistant/template-functions/label_areas/)、[`label_devices`](/home-assistant/template-functions/label_devices/) 或 [`label_entities`](/home-assistant/template-functions/label_entities/)）时，此函数非常有用。例如，您可以在 自动化 中使用它，按名称动态查找具有特定标签的所有 实体 或 设备，而无需提前知道内部 ID。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ label_id("Critical") }}
```

输出（`string`）：`critical`

**作为过滤器**

```jinja
{{ "Critical" | label_id }}
```

输出（`string`）：`critical`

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
label_id(
    lookup_value: str,
) -> str | None
```

### 函数参数

可以为该函数提供以下参数。

- **`lookup_value`**（`string`，必需）：要查找的标签名称。返回匹配的标签 ID，如果不存在该名称的标签，则返回 `None`。您可以在 [![Open **Settings** > **Areas, labels & zones** in your Home Assistant instance.](https://my.home-assistant.io/badges/labels.svg)](https://my.home-assistant.io/redirect/labels/) 中找到标签。

## 了解更多

- 当没有标签与名称匹配时，返回 `None`。
- 名称中的大小写字母和空格无关紧要。`"critical"` 可以匹配名为 `"Critical"` 的标签。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 按名称查找标签 ID

使用标签的友好名称查找其内部 ID。

```jinja
{{ label_id("Energy Monitoring") }}
```

输出（`string`）：`energy_monitoring`

### 使用标签 ID 查找具有该标签的所有实体

将 `label_id` 与 [`label_entities`](/home-assistant/template-functions/label_entities/) 结合使用，通过标签的友好名称查找具有特定标签的所有实体。

```jinja
{{ label_entities(label_id("Critical")) }}
```

输出（`list`）：

```text
[
  "sensor.living_room_temperature",
  "binary_sensor.front_door",
]
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::



















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取标签名称：label_name](/home-assistant/template-functions/label_name/) - 根据标签 ID 返回标签的名称。




- [获取标签描述：label_description](/home-assistant/template-functions/label_description/) - 根据标签 ID 返回标签的描述。




- [获取所有标签：labels](/home-assistant/template-functions/labels/) - 返回所有标签 ID 的列表，或分配给特定实体、设备或区域的标签。




- [获取带有标签的区域：label_areas](/home-assistant/template-functions/label_areas/) - 返回已分配特定标签的区域 ID 列表。




- [获取带有标签的设备：label_devices](/home-assistant/template-functions/label_devices/) - 返回已分配特定标签的设备 ID 列表。




- [获取带有标签的实体：label_entities](/home-assistant/template-functions/label_entities/) - 返回被分配了特定标签的实体 ID 列表。
