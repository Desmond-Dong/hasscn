---
title: 相对时间（已弃用）：relative_time
function_name: relative_time
description: 返回一个人类可读的字符串，描述某个日期时间距今多久。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: datetime
return_type: string
limited: false
since: 0.7
deprecated_in_favor_of: time_since
related_functions:
  - time_since
  - time_until
  - now
  - as_datetime
search: false
---

# 相对时间（已弃用）：relative_time

`relative_time` 模板函数返回一个人类可读的字符串，描述某个 datetime（日期时间）距今多久。给它一个过去的日期时间，它会返回类似"2 hours"或"3 days"的结果。

此函数已被弃用，建议改用 [`time_since`](/home-assistant/template-functions/time_since/)，它提供相同的功能，并且额外支持控制精度。对于所有新的 模板，你都应该使用 [`time_since`](/home-assistant/template-functions/time_since/)。`relative_time` 仍可用于向后兼容，但可能会在未来版本中移除。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ relative_time(states.binary_sensor.front_door.last_changed) }}
```

输出（`string`）：`2 hours`

**作为过滤器**

```jinja
{{ states.binary_sensor.front_door.last_changed | relative_time }}
```

输出（`string`）：`2 hours`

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
relative_time(
    value: datetime,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`datetime`，必需）：一个表示过去某个时间点的日期时间对象。该函数会计算此日期时间与现在之间经过的时间。

## 迁移到 time_since

在模板中将 `relative_time` 替换为 [`time_since`](/home-assistant/template-functions/time_since/)。基本用法完全相同：

**Using time_since instead**

```jinja
{{ time_since(states.binary_sensor.front_door.last_changed) }}
```

输出（`string`）：`2 hours`

[`time_since`](/home-assistant/template-functions/time_since/) 的优势在于可选的精度参数，它可以让你控制输出中包含多少个时间组成部分：

**time_since with precision**

```jinja
{{ time_since(states.binary_sensor.front_door.last_changed, 2) }}
```

输出（`string`）：`2 hours 30 minutes`

## 注意事项

- 已弃用。对于新模板，请使用支持精度参数的 [`time_since`](/home-assistant/template-functions/time_since/)。
- 仅返回最大的时间单位，并四舍五入到最接近的整数。例如，2 小时 15 分钟会返回 `"2 hours"`，而 2 小时 45 分钟会返回 `"3 hours"`。
- 由于这种舍入方式，结果不会进位到下一个单位。例如，59 分 40 秒会返回 `"60 minutes"`，而不是 `"1 hour"`。
- 未来的日期时间会原样返回，不会报错。
- 如果输入不是日期时间，则会原样返回。
- 接受没有时区的日期时间，它们会被视为你的本地时间。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 显示某事发生在多久之前

显示自传感器上次更改 状态以来经过的时间。

```jinja
{{
  "Last updated "
  ~ relative_time(states.sensor.temperature.last_changed) ~ " ago"
}}
```

输出（`string`）：`Last updated 45 minutes ago`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [人类可读的时间间隔：time_since](/home-assistant/template-functions/time_since/) - 返回一个人类可读的字符串，描述自某个日期时间以来经过了多少时间。




- [人类可读的剩余时间：time_until](/home-assistant/template-functions/time_until/) - 返回一个人类可读的字符串，描述距离某个日期时间还剩多少时间。




- [当前本地日期和时间：now](/home-assistant/template-functions/now/) - 返回您所在本地时区的当前日期和时间。




- [转换为日期时间：as_datetime](/home-assistant/template-functions/as_datetime/) - 将字符串或时间戳转换为日期时间对象。
