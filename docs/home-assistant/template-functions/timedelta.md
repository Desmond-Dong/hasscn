---
title: 创建时间长度：timedelta
function_name: timedelta
description: 根据数值时间组件创建 timedelta 对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: datetime
return_type: timedelta
limited: true
since: 0.7
related_functions:
  - as_timedelta
  - timedelta_string
  - now
  - utcnow
  - today_at
  - as_datetime
search: false
---

# 创建时间长度：timedelta

`timedelta` 模板函数根据天数、小时、分钟和秒等数值创建 timedelta 对象。这会生成一个时长，你可以将其与 datetime 对象相加或相减，以计算未来或过去的时间。

每当你需要将时间偏移特定数量时，`timedelta` 就是表达该数量的方式。例如，你可能想检查传感器在过去 10 分钟内是否发生了变化、计算 2 小时后是什么时间，或者判断某个事件是否发生在 3 天之前。你可以先创建一个具有所需时长的 timedelta，然后将其与 [`now`](/home-assistant/template-functions/now/) 这样的 datetime 相加或相减。如果你需要从 ISO 8601 字符串而不是数值解析时长，请使用 [`as_timedelta`](/home-assistant/template-functions/as_timedelta/)。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ timedelta(hours=2, minutes=30) }}
```

输出（`timedelta`）：`2:30:00`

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
timedelta(
    days: float = 0,
    seconds: float = 0,
    microseconds: float = 0,
    milliseconds: float = 0,
    minutes: float = 0,
    hours: float = 0,
    weeks: float = 0,
) -> timedelta
```

### 函数参数

以下参数可以提供给此函数。所有参数都是可选的，默认值为 0。你可以组合多个参数来创建任意时长。

- **`days`**（`float`，可选，默认 `0`）：天数。
- **`seconds`**（`float`，可选，默认 `0`）：秒数。
- **`microseconds`**（`float`，可选，默认 `0`）：微秒数。
- **`milliseconds`**（`float`，可选，默认 `0`）：毫秒数。
- **`minutes`**（`float`，可选，默认 `0`）：分钟数。
- **`hours`**（`float`，可选，默认 `0`）：小时数。
- **`weeks`**（`float`，可选，默认 `0`）：周数。

## 值得了解

- 所有参数都仅限关键字参数。应调用为 `timedelta(hours=2)`，而不是 `timedelta(2)`。
- 数值可以为负数，也可以超出其通常的范围。`timedelta(hours=36)` 和 `timedelta(days=1, hours=12)` 产生相同的时长。
- 没有 `months` 或 `years` 参数。可以用 `days=30` 表示大约一个月，或者通过直接调整 `now()` 的组件来计算未来日期。

## 时长的加减

最常见的用法是将 timedelta 与 [`now`](/home-assistant/template-functions/now/) 相加或相减，以计算过去或未来的时间。

```jinja
{{ now() - timedelta(hours=1) }}
```

输出（`datetime`）：`2024-03-15 13:30:00.123456+01:00`

```jinja
{{ now() + timedelta(days=7) }}
```

输出（`datetime`）：`2024-03-22 14:30:00.123456+01:00`

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 检查某物最近是否发生变化

判断传感器在过去 10 分钟内是否改变了 状态。

```jinja
{{
  now() - states.binary_sensor.motion.last_changed
  < timedelta(minutes=10)
}}
```

输出（`boolean`）：`true`

### 检查某事是否已逾期

判断一株植物上次浇水是否已超过 3 天。

```jinja
{{
  now() - states.sensor.plant_last_watered.last_changed
  > timedelta(days=3)
}}
```

输出（`boolean`）：`false`

### 计算用于显示的未来时间

显示 45 分钟后是什么时间，并格式化以便用于通知。

```jinja
{{ (now() + timedelta(minutes=45)).strftime("%H:%M") }}
```

输出（`string`）：`15:15`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::



















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [解析持续时间字符串：as_timedelta](/home-assistant/template-functions/as_timedelta/) - 将 ISO 8601 持续时间字符串解析为 timedelta 对象。




- [人类可读的时长：timedelta_string](/home-assistant/template-functions/timedelta_string/) - 返回 timedelta 时长的人类可读字符串表示。




- [当前本地日期和时间：now](/home-assistant/template-functions/now/) - 返回您所在本地时区的当前日期和时间。




- [当前 UTC 日期和时间：utcnow](/home-assistant/template-functions/utcnow/) - 返回当前的 UTC 日期和时间。




- [在指定时间：today_at](/home-assistant/template-functions/today_at/) - 返回今天的日期与指定时间的组合。




- [转换为日期时间：as_datetime](/home-assistant/template-functions/as_datetime/) - 将字符串或时间戳转换为日期时间对象。
