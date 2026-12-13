---
title: 获取状态属性：state_attr
function_name: state_attr
description: 从实体的状态中返回特定属性的值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: state
return_type: any
limited: false
since: 0.7
related_functions:
  - states
  - is_state_attr
  - is_state
  - has_value
search: false
---

# 获取状态属性：state_attr

`state_attr` 模板函数从实体的状态中返回特定属性的值。Home Assistant 中的实体通常比其主状态包含更多信息。例如，一个 climate 实体的状态可能是 `heating`，但它还拥有 `temperature`、`current_temperature` 和 `hvac_modes` 等属性。

每当您需要实体主状态之外的信息时，就会用到这个函数。常见的例子包括读取灯光的亮度、设备的电池电量、实体的友好名称，或者 select 实体上可用的选项列表。如果实体或属性不存在，它会返回 `None` 而不是引发错误。

:::tip
对于仪表盘，[Tile 卡片](/home-assistant/dashboards/tile/)无需模板即可将属性显示为徽章。当您需要在自动化、通知消息或其他模板中使用该值时，请使用 `state_attr()`。
:::

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ state_attr("climate.living_room", "temperature") }}
```

输出（`float`）：`21.0`

**作为过滤器**

```jinja
{{ "climate.living_room" | state_attr("temperature") }}
```

输出（`float`）：`21.0`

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
state_attr(
    entity_id: str,
    attribute: str,
) -> Any
```

### 函数参数

以下参数可以提供给此函数。

- **`entity_id`**（`string`，必需）：要从中获取属性的实体 ID。
- **`attribute`**（`string`，必需）：要检索的属性名称。如果实体或属性不存在，则返回 `None`。

:::tip
要查看实体的所有可用属性，请前往 [![Open **Settings** > **Tools** > **States** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_states.svg)](https://my.home-assistant.io/redirect/tools_states/) 并选择该实体。属性列在状态值下方。
:::

## 背景知识

- 当实体或属性不存在时返回 `None`。可以与 [`| default(value)`](/home-assistant/template-functions/default/) 链接使用以提供回退值。
- 属性值保持其原始类型，因此像 `brightness` 这样的数值属性会以数字形式返回，无需转换。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 获取灯光的亮度

读取灯光当前设置的亮度。

```jinja
{{ state_attr("light.living_room", "brightness") }}
```

输出（`integer`）：`178`

### 获取电池电量

检查设备的电池百分比。

```jinja
{{ state_attr("sensor.phone_battery", "battery_level") }}
```

输出（`integer`）：`85`

### 在条件中使用属性

检查当前温度是否低于目标温度。

```jinja
{{
  state_attr("climate.living_room", "current_temperature")
  < state_attr("climate.living_room", "temperature")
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



- [获取实体状态：states](/home-assistant/template-functions/states/) - 返回实体的状态值，或让你遍历所有实体状态。




- [测试状态属性：is_state_attr](/home-assistant/template-functions/is_state_attr/) - 测试实体（entity）的特定属性是否具有给定值。




- [测试实体状态：is_state](/home-assistant/template-functions/is_state/) - 测试实体（entity）是否处于特定状态。




- [检查实体是否有值：has_value](/home-assistant/template-functions/has_value/) - 测试实体是否存在并具有有效状态（不是 unavailable 或 unknown）。
