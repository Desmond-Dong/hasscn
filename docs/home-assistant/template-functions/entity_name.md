---
title: 获取实体名称：entity_name
function_name: entity_name
description: 根据实体 ID 获取实体名称，不包含其设备的名称。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: entity
return_type: string or None
limited: false
since: 2026.4
related_functions:
  - states
  - is_hidden_entity
  - area_name
  - device_name
search: false
---

# 获取实体名称：entity_name

`entity_name` 模板函数会根据实体 ID 返回 实体 的名称，不包含其 设备 的名称。例如，对于设备 _客厅传感器_ 的温度传感器，它会返回 _温度_。它会先在 实体 注册表中查找名称；如果实体未注册，则回退到状态对象的友好名称。如果实体完全不存在，则返回 `None`。

当你希望显示人类可读的名称而不是原始实体 ID 时，这很有用。例如，你可能想构建一个 通知，其中显示"温度是 21 °C"，而不是"sensor.living_room_temperature 是 21 °C"。当你遍历实体 ID 列表并需要以可读格式向用户呈现其名称时，它也很有用。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ entity_name("sensor.living_room_temperature") }}
```

输出（`string`）：`温度`

**作为过滤器**

```jinja
{{ "sensor.living_room_temperature" | entity_name }}
```

输出（`string`）：`温度`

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
entity_name(
    entity_id: str,
    *,
    fallback: bool = False,
) -> str | None
```

### 函数参数

以下参数可提供给此函数。

- **`entity_id`**（`string`，必需）：要查找的实体 ID。返回名称字符串；如果实体不存在，则返回 `None`。
- **`fallback`**（`boolean`，可选，默认 `false`）：如果为 `true`，当实体没有自己的名称时（例如设备的主实体），返回设备的名称。例如，`entity_name("switch.coffee_machine", fallback=true)` 返回 `Coffee machine`，而不是空字符串。自 Home Assistant 2026.11 起可用。

## 注意事项

- 当实体不存在时返回 `None`。可与 [`| default(value)`](/home-assistant/template-functions/default/) 链式组合以提供回退值。
- 优先使用实体注册表中的名称（不包含设备名称），然后回退到状态对象的友好名称。
- 没有自身名称的实体（例如设备的主实体）会返回空字符串。要改为获取设备名称，请使用 `fallback=true`。
- `fallback` 参数是在 Home Assistant 2026.11 中添加的。在较早版本中使用它会导致错误 `entity_name() got an unexpected keyword argument 'fallback'`。
- 将 `entity_name` 用作筛选器时，请在括号中添加参数：`| entity_name(fallback=true)`。使用 [`map`](/home-assistant/template-functions/map/) 时，请使用 `map("entity_name", fallback=true)`。
- 传入实体 ID，而不是状态对象。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 在通知中使用实体名称

发送一个 通知，其中使用 传感器 的可读名称而不是其实体 ID。将 `entity_name` 与 [`device_name`](/home-assistant/template-functions/device_name/) 和 [`area_name`](/home-assistant/template-functions/area_name/) 组合，以根据各部分构建名称。没有值的部分（例如设备主实体的实体名称）会被省略。

例如，此动作会发送 `Hallway Front door sensor is on`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          {% set door = "binary_sensor.front_door" %}
          {{ [area_name(door), device_name(door), entity_name(door)]
             | select | join(" ") }} is {{ states(door) }}
```

</details>

### 列出所有已开启的灯的名称

遍历所有灯实体，并显示当前已开启的每个灯的名称。
灯通常是其设备的主实体，因此 `fallback=true` 会为它们使用设备名称。

```jinja
{% for light in states.light | selectattr("state", "eq", "on") %}
  {{ entity_name(light.entity_id, fallback=true) }}
{% endfor %}
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取实体状态：states](/home-assistant/template-functions/states/) - 返回实体的状态值，或让你遍历所有实体状态。




- [测试实体是否隐藏：is_hidden_entity](/home-assistant/template-functions/is_hidden_entity/) - 测试一个实体（entity）是否在实体注册表中处于隐藏状态。




- [获取区域名称：area_name](/home-assistant/template-functions/area_name/) - 根据区域 ID、实体 ID 或设备 ID 返回区域名称。




- [获取设备名称：device_name](/home-assistant/template-functions/device_name/) - 根据设备 ID 或实体 ID 返回设备名称。
