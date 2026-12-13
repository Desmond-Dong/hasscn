---
title: 检查实体是否有值：has_value
function_name: has_value
description: 测试实体是否存在并具有有效状态（不是 unavailable 或 unknown）。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
  - test
category: state
return_type: boolean
limited: false
since: 2023.3
related_functions:
  - states
  - is_state
  - state_attr
search: false
---

# 检查实体是否有值：has_value

`has_value` 模板函数用于检查 实体 是否存在并具有有意义的状态。如果实体不存在、为 `unavailable` 或为 `unknown`，则返回 `false`。否则返回 `true`。

这对于构建健壮的 模板 至关重要，使其在 传感器 离线或尚未上报时不会出错。传感器可能会暂时变为 `unavailable`（例如，当电池供电的 设备 进入休眠时）或 `unknown`（在 Home Assistant 启动期间）。先通过 `has_value` 进行检查，可以避免计算中出现错误，或者改为显示回退消息，而不是显示令人困惑的值。

:::tip
自动化触发器和条件允许你通过可视化编辑器要求实体具有有效状态。当你需要在模板表达式中进行检查时，请使用 `has_value()`。
:::

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ has_value("sensor.temperature") }}
```

输出（`boolean`）：`true`

**作为过滤器**

```jinja
{{ "sensor.temperature" | has_value }}
```

输出（`boolean`）：`true`

**作为测试**

```jinja
{% if "sensor.temperature" is has_value %}
  Sensor is available
{% endif %}
```

输出（`string`）：`Sensor is available`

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
has_value(
    entity_id: str,
) -> bool
```

### 函数参数

可以向此函数提供以下参数。

- **`entity_id`**（`string`，必需）：要检查的实体 ID。如果实体存在且其状态不是 `unavailable` 或 `unknown`，则返回 `true`。

:::tip
你可以通过 [![Open **Settings** > **Tools** > **States** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_states.svg)](https://my.home-assistant.io/redirect/tools_states/) 查看实体是否为 `unavailable` 或 `unknown`。状态列会显示当前值。
:::

## 须知

- 对于不存在的实体返回 `false`，因此在使用 [`states`](/home-assistant/template-functions/states/) 读取状态之前先使用此函数，可避免在下游处理 `unknown` 或 `unavailable`。
- 将 `unavailable` 和 `unknown` 同等对待。如果你只想排除其中一种，请使用 [`is_state`](/home-assistant/template-functions/is_state/) 与特定状态进行比较。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 安全地读取传感器值并使用回退内容

仅在传感器值可用时使用它，否则显示默认消息。

```jinja
{% if has_value("sensor.outdoor_temperature") %}
  It's {{ states("sensor.outdoor_temperature") }}°C outside
{% else %}
  Temperature sensor is not available
{% endif %}
```

输出（`string`）：`It's 18.5°C outside`

### 为计算添加防护

在进行数学运算之前，先检查传感器是否有值，以防止出错。

```jinja
{% if has_value("sensor.power_usage") %}
  {{ states("sensor.power_usage") | float * 0.25 }}
{% else %}
  0
{% endif %}
```

输出（`float`）：`62.5`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取实体状态：states](/home-assistant/template-functions/states/) - 返回实体的状态值，或让你遍历所有实体状态。




- [测试实体状态：is_state](/home-assistant/template-functions/is_state/) - 测试实体（entity）是否处于特定状态。




- [获取状态属性：state_attr](/home-assistant/template-functions/state_attr/) - 从实体的状态中返回特定属性的值。
