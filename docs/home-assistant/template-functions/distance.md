---
title: 计算距离：distance
function_name: distance
description: 计算两点之间或从家出发的距离，单位为公里或英里。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: state
return_type: float
limited: false
since: 0.7
related_functions:
  - closest
  - states
search: false
---

# 计算距离：distance

`distance` 模板函数计算两个位置之间的直线距离。如果只提供一个位置，则计算从你家到该点的距离。位置可以指定为 实体 ID（适用于带 GPS 坐标的实体，例如地理位置区域或人员）、状态对象，或纬度/经度对。

这对于基于邻近度的 自动化 很有用。你可以在某人距离家一定范围内时发送 通知，检查家庭成员之间相距多远，或者确定某个实体距离特定地理位置区域有多远。结果是数字，单位为你所在的单位制下的公里或英里，可用于 条件 和比较。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ distance("device_tracker.phone") }}
```

输出（`float`）：`5.2`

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
distance(
    *args: str | State | float,
) -> float | None
```

### 函数参数

以下参数可提供给此函数。

- **`args`**（`any`，必需）：一个或两个位置。位置可以是带 GPS 数据的实体 ID（例如 `zone.work`）、状态对象，或连续两个代表纬度和经度的数字。地理位置区域名称（如 `"Work"`）不可用，因为非实体 ID 的文本会被当作纬度读取。有效调用示例：`distance("device_tracker.phone")`（从家到该实体的距离）、`distance(52.5, 13.4)`（从家到某一纬度/经度点的距离）、`distance("device_tracker.a", "device_tracker.b")`（两个实体之间的距离）、`distance("device_tracker.phone", 52.5, 13.4)`（实体与纬度/经度点之间的距离）。

## 须知

- 当任一位置缺少 GPS 坐标时返回 `None`，因此请对比较中的缺失数据进行防护。
- 结果使用你所在单位制的长度单位：公制为公里，美制为英里。要检查你的单位制，请前往 [![Open **设置** > **系统** > **常规** in your Home Assistant instance.](https://my.home-assistant.io/badges/general.svg)](https://my.home-assistant.io/redirect/general/)。
- 只传入一个位置参数时，距离从你的 Home Assistant 家庭位置开始测量。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 到家的距离

计算某个设备跟踪器距离家有多远。

```jinja
{{ distance("device_tracker.phone") | round(1) }}
```

输出（`float`）：`5.2`

### 两个实体之间的距离

计算两个人之间的距离。

```jinja
{{
  distance("device_tracker.phone_a",
  "device_tracker.phone_b") | round(1)
}}
```

输出（`float`）：`12.7`

### 使用坐标计算距离

计算从家到特定纬度/经度的距离。

```jinja
{{ distance(52.5, 13.4) | round(1) }}
```

输出（`float`）：`847.3`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [查找最近的实体：closest](/home-assistant/template-functions/closest/) - 查找距离给定位置、家庭或其他实体最近的实体。




- [获取实体状态：states](/home-assistant/template-functions/states/) - 返回实体的状态值，或让你遍历所有实体状态。
