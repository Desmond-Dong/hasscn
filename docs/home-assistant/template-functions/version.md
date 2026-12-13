---
title: 解析版本字符串：version
function_name: version
description: 将字符串转换为支持比较运算符的版本对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: functional
return_type: AwesomeVersion
limited: true
since: 2023.4
related_functions:
  - states
search: false
---

# 解析版本字符串：version

`version` 模板函数将字符串转换为一个可以与其他版本对象进行比较的版本对象。它不是将版本字符串当作纯文本来比较（那样 `9.0` 会错误地排在 `10.0` 之后），而是能够理解语义化版本并进行正确比较。

当你的设备或软件以传感器值的形式报告其固件或软件版本时，这会非常有用。例如，你可能想检查设备的固件是否过时、在检测到新版本时触发自动化，或者按版本号筛选设备列表。版本对象可以处理常见的版本格式，如 `1.2.3`、`2024.1.0` 和 `1.0.0-beta`。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ version("2.1.0") > version("2.0.0") }}
```

输出（`boolean`）：`true`

**作为过滤器**

```jinja
{{ "2.1.0" | version > "2.0.0" | version }}
```

输出（`boolean`）：`true`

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
version(
    value: str,
) -> AwesomeVersion
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`string`，必需）：要解析的版本字符串。支持常见格式，如 `1.2.3`、`2024.1.0` 或 `1.0-beta`。

## 比较版本

版本对象支持所有比较运算符。这比直接比较版本字符串安全得多，因为字符串比较会认为 `9.0` 大于 `10.0`。

**正确的版本比较**

```jinja
{{ version("10.0") > version("9.0") }}
```

输出（`boolean`）：`true`

**错误的字符串比较**

```jinja
{{ "10.0" > "9.0" }}
```

输出（`boolean`）：`false`

## 需要了解的内容

- 你可以将版本对象与纯字符串进行比较，顺序不限。例如，`version("2099.9.9") < "2099.9.10"` 的结果是 `true`。
- 版本解析非常宽松，从不失败，即使对于 `unknown` 这样的文本也是如此。不常见的格式可能会以你意想不到的方式解析，因此请用真实值测试你的比较。
- 如果任意一侧不是有效版本，比较运算符 `<`、`>`、`<=` 和 `>=` 会引发错误。当传感器状态为 `unavailable` 或 `unknown` 时就会发生这种情况。为避免此问题，请先检查状态，例如使用 [`has_value`](/home-assistant/template-functions/has_value/)。`==` 比较永远不会引发错误。
- 当你输出版本对象时，它会显示版本文本。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 检查固件是否为最新

将设备当前的固件版本与所需的最低版本进行比较。

```jinja
{% set current = states("sensor.device_firmware") | version %}
{% set required = version("3.2.0") %}
{% if current >= required %}
  Firmware is up to date
{% else %}
  Firmware update required
{% endif %}
```

输出（`string`）：`Firmware is up to date`

### 版本变更时通知

检测软件版本是否已提升，这可能表明已安装了更新。

**检查是否有更新的版本**

```jinja
{{ version("2024.4.0") > version("2024.3.1") }}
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
