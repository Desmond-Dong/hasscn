---
title: 解析 JSON 字符串：from_json
function_name: from_json
description: 将 JSON 字符串解析为 Python 对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: any
limited: true
since: 0.7
related_functions:
  - to_json
  - combine
search: false
---

# 解析 JSON 字符串：from_json

`from_json` 过滤器接收一个 JSON 格式的字符串，并将其解析为 Python 对象（字典、列表、字符串、数字或布尔值）。它与 [`to_json`](/home-assistant/template-functions/to_json/) 相反，后者是将对象转换为 JSON 字符串。

在处理从外部服务接收的数据时，这至关重要。许多集成将 JSON 数据以字符串形式存储在实体状态或属性中。例如，MQTT 消息、REST 传感器响应和 webhook 负载通常以 JSON 字符串的形式到达，你需要先解析它们才能访问其中的各个值。解析后，你可以使用标准的字典和列表操作来提取所需的数据。可选的 [`default`](/home-assistant/template-functions/default/) 参数让你可以在 JSON 无效时提供一个回退值，从而避免模板中出现错误。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ ''{"temperature": 21.5, "humidity": 45}'' | from_json }}
```

输出（`dict`）：`{'temperature': 21.5, 'humidity': 45}`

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
value | from_json(
    default: Any = <raises error>,
) -> Any
```

### 函数参数

可以为该过滤器提供以下参数。

- **`default`**（`any`，可选）：当 JSON 字符串无效或无法解析时返回的值。如果未提供，则在输入无效时会引发错误。

## 使用默认值

如果输入可能不是有效的 JSON，请提供一个默认值以避免错误。

```jinja
{{ "not valid json" | from_json(default={}) }}
```

输出（`dict`）：`{}`

## 值得了解的信息

- 如果不提供默认值，无效的 JSON 会引发错误，这可能会破坏你的模板。
- JSON 仅使用双引号。像 `'{"a": 1}'` 这样的单引号字符串需要包裹一个内部本身使用双引号的字符串。
- 返回匹配的 Python 类型：对象变为 dict，数组变为 list，`null` 变为 `None`。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 解析 MQTT 消息

从 JSON 格式的 MQTT 传感器负载中提取一个值。

```jinja
{% set payload = states("sensor.mqtt_sensor") | from_json %}
Temperature: {{ payload.temperature }}
Humidity: {{ payload.humidity }}
```

输出（`string`）：

```text
Temperature: 21.5
Humidity: 45
```

### 解析 REST 传感器响应

访问以 JSON 字符串形式存储的 REST API 响应中的嵌套数据。

```jinja
{% set data = states("sensor.api_response") | from_json %}
{{ data.results | map(attribute="name") | list }}
```

输出（`list`）：`["Item A", "Item B", "Item C"]`

### 使用默认值进行安全解析

在处理可能并非总是有效 JSON 的数据时，使用默认值可以让你的模板保持正常工作。

```jinja
{% set data = states("sensor.maybe_json")
   | from_json(default={"status": "unknown"}) %}
Status: {{ data.status }}
```

输出（`string`）：`Status: unknown`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [序列化为 JSON：to_json](/home-assistant/template-functions/to_json/) - 将一个值序列化为 JSON 字符串。




- [合并字典：combine](/home-assistant/template-functions/combine/) - 将多个字典合并为一个。
