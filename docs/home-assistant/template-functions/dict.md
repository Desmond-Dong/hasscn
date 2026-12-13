---
title: 创建字典：dict
function_name: dict
description: 从关键字参数创建字典。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: functional
return_type: dict
limited: true
since: 0.7
related_functions:
  - combine
  - to_json
  - from_json
search: false
---

# 创建字典：dict

`dict` 模板函数从关键字参数创建一个字典（也称为映射）。每个关键字成为字典中的一个键，其值成为对应的值。这等同于 Python 的 `dict()` 构造函数，并提供了一种在模板中内联创建字典的简洁方式。

当您需要即时构建字典时，这非常有用，例如在为动作构造数据负载、向脚本传递结构化数据，或创建查找表时。虽然您也可以使用 `{"key": "value"}` 字面量语法创建字典，但当您有很多键或想避免给键名加引号时，`dict()` 函数可能更易于阅读。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ dict(name="Living Room", brightness=255, color="warm") }}
```

输出（`dict`）：`{'name': 'Living Room', 'brightness': 255, 'color': 'warm'}`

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
dict(
    **kwargs: Any,
) -> dict
```

### 函数参数

可以为该函数提供以下参数。

- **`kwargs`**（`any`，可选）：任意数量的关键字参数。每个关键字成为结果字典中的一个键，其参数值成为对应的值。

## 谨记

- 仅接受关键字参数。包含空格、连字符或保留字的键无法使用此函数创建。请改用字面量语法 `{"my key": value}`。
- 键始终是字符串，即使它们在调用中看起来像标识符。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 构建动作数据

创建一个字典，作为数据传递给动作调用。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data: >
        {{
          dict(
            title="Alert",
            message="Motion detected in " ~ states("sensor.room"),
            priority="high"
          )
        }}
```

</details>

### 创建查找表

构建一个从键到值的映射，用于快速查找。

```jinja
{% set icons = dict(
  clear="☀️",
  cloudy="☁️",
  rainy="🌧️"
) %}
{{ icons.get(states("weather.home"), "❓") }}
```

输出（`string`）：`☀️`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [合并字典：combine](/home-assistant/template-functions/combine/) - 将多个字典合并为一个。




- [序列化为 JSON：to_json](/home-assistant/template-functions/to_json/) - 将一个值序列化为 JSON 字符串。




- [解析 JSON 字符串：from_json](/home-assistant/template-functions/from_json/) - 将 JSON 字符串解析为 Python 对象。
