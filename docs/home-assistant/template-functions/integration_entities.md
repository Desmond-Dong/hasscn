---
title: 获取某个集成的实体：integration_entities
function_name: integration_entities
description: 返回与某个集成或配置条目关联的实体 ID 列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: entity
return_type: list of strings
limited: true
since: 2022.4
related_functions:
  - config_entry_id
  - config_entry_attr
  - area_entities
  - states
search: false
---

# 获取某个集成的实体：integration_entities

`integration_entities` 模板函数返回属于特定 集成 或配置条目的 实体 ID 列表。你可以传入域（domain）名称（例如 `hue`）来获取该集成的所有实体，或者传入配置条目标题（例如 `Living Room Hue Bridge`）来缩小到特定实例。

当同一个集成有多个实例，而你只需要处理其中一个实例的实体时，这尤其有用。例如，如果你有两个 Hue 网桥，可以通过各自的配置条目标题分别获取每个网桥的实体。你也可以用它来统计某个集成创建了多少个实体，或者一次性检查属于某个特定集成的所有实体的状态。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ integration_entities("hue") }}
```

输出（`list`）：

```text
[
  "light.living_room",
  "light.bedroom",
  "sensor.hue_motion",
]
```

**作为过滤器**

```jinja
{{ "hue" | integration_entities }}
```

输出（`list`）：

```text
[
  "light.living_room",
  "light.bedroom",
  "sensor.hue_motion",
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
integration_entities(
    entry_name: str,
) -> list[str]
```

### 函数参数

以下参数可以提供给此函数。

- **`entry_name`**（`string`，必需）：集成域名（例如 `hue`）或配置条目标题（例如 `Living Room Hue Bridge`）。当匹配到配置条目标题时，仅返回该特定配置条目的实体。否则，返回该域的所有实体。

## 须知

- 域名会返回该集成每个配置条目的实体。使用配置条目标题可缩小到一个实例。
- 配置条目标题匹配优先于域名匹配，因此看起来像域名的标题会先作为标题进行匹配。
- 在没有匹配项时返回空列表，而不是引发错误。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 统计某个集成的实体数量

了解某个特定 集成 注册了多少个实体。

```jinja
{{ integration_entities("zwave_js") | count }}
```

输出（`integer`）：`42`

### 检查某个集成中是否有任何实体不可用

遍历某个集成的所有实体，检查是否有任何实体处于 `unavailable` 状态。

```jinja
{{
  integration_entities("mqtt")
  | select("is_state", "unavailable")
  | list
  | count > 0
}}
```

输出（`boolean`）：`false`

### 获取特定配置条目的实体

当同一个集成有多个实例时，使用配置条目标题仅获取其中一个实例的实体。

```jinja
{{ integration_entities("Living Room Hue Bridge") }}
```

输出（`list`）：

```text
[
  "light.living_room_ceiling",
  "light.living_room_lamp",
]
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取配置条目 ID：config_entry_id](/home-assistant/template-functions/config_entry_id/) - 从实体 ID 获取配置条目 ID。




- [获取配置条目属性：config_entry_attr](/home-assistant/template-functions/config_entry_attr/) - 从配置条目中获取特定属性。




- [获取区域中的实体：area_entities](/home-assistant/template-functions/area_entities/) - 返回与给定区域关联的实体 ID 列表。




- [获取实体状态：states](/home-assistant/template-functions/states/) - 返回实体的状态值，或让你遍历所有实体状态。
