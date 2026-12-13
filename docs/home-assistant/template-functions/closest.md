---
title: 查找最近的实体：closest
function_name: closest
description: 查找距离给定位置、家庭或其他实体最近的实体。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: state
return_type: State
limited: false
since: 0.7
related_functions:
  - distance
  - states
  - expand
search: false
---

# 查找最近的实体：closest

`closest` 模板函数会查找在地理位置上最接近给定位置的 实体。默认情况下，它会以你的家庭位置作为比较对象，但你也可以指定坐标或另一个实体作为参考点。

这对于基于位置的 自动化 很有用。例如，你可以找出哪位家庭成员离家最近、哪家商店离你当前位置最近，或者哪个设备跟踪器最接近特定 zone。该函数返回完整的状态对象，因此你可以访问实体的名称、状态、属性和 ID。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ closest(states.device_tracker).name }}
```

输出（`string`）：`Phone`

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
closest(
    *args: str | State | list,
) -> State | None
```

### 函数参数

以下参数可提供给此函数。

- **`args`**（`any`，必需）：可以通过多种方式调用。仅传入实体或分组时，它会查找离家庭最近的实体。传入坐标或区域后再传入实体时，它会查找离该点最近的实体。返回一个状态对象；如果没有任何实体具有位置数据，则返回 `None`。

## 调用 closest 的不同方式

查找离家最近的实体：

**离家庭最近的设备跟踪器**

```jinja
{{ closest(states.device_tracker).name }}
```

输出（`string`）：`Phone`

查找离特定区域最近的实体：

**离工作地点最近的设备跟踪器**

```jinja
{{ closest("zone.work", states.device_tracker).name }}
```

输出（`string`）：`Tablet`

查找离特定坐标最近的实体：

**离坐标最近的实体**

```jinja
{{ closest(52.5, 13.4, states.device_tracker).name }}
```

输出（`string`）：`Phone`

## 注意事项

- 当没有任何实体具有可用的 GPS 坐标时，返回 `None`，因此在访问 `.name` 或其他属性之前请先检查。
- 只有带有纬度和经度属性的实体才会被考虑。没有坐标的实体会被静默跳过。
- 返回完整的状态对象，而不仅仅是实体 ID 或名称。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 显示谁离家最近及其距离

将 `closest` 与 [`distance`](/home-assistant/template-functions/distance/) 结合使用，可同时显示谁最近以及他们有多远。

```jinja
{% set nearest = closest(states.person) %}
{{ nearest.name }} is closest at
{{ distance(nearest) | round(1) }} km away
```

输出（`string`）：`Paulus is closest at 2.3 km away`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [计算距离：distance](/home-assistant/template-functions/distance/) - 计算两点之间或从家出发的距离，单位为公里或英里。




- [获取实体状态：states](/home-assistant/template-functions/states/) - 返回实体的状态值，或让你遍历所有实体状态。




- [将组展开为实体：expand](/home-assistant/template-functions/expand/) - 将组和地理位置区域展开为单个实体状态对象的列表。
