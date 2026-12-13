---
title: 当前本地日期和时间：now
function_name: now
description: 返回您所在本地时区的当前日期和时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: datetime
return_type: datetime
limited: false
since: 0.7
related_functions:
  - utcnow
  - today_at
  - as_timestamp
  - time_since
search: false
---

# 当前本地日期和时间：now

`now` 模板函数返回您所在本地时区的当前日期和时间。它为您提供一个完整的日期和时间对象，可用于做出决策、格式化显示或计算时间差。

许多 自动化 和 模板 需要知道现在是什么时间。您可能想在早上和晚上发送不同的问候语，只在日落后打开灯光，在触发工作例程前检查是否为工作日，或者显示某件事发生在多久之前。`now()` 是实现所有这些功能的起点。通过返回结果，您可以获取当前的小时、分钟、日、月、星期几等信息。在模板中使用 `now()` 还会使模板在每分钟开始时重新求值，因此与时间相关的值会自动保持最新。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ now() }}
```

输出（`datetime`）：`2024-03-15 14:30:00.123456+01:00`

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
now() -> datetime
```

## 处理返回结果

`now()` 返回一个 datetime 对象。您可以访问各个组成部分并格式化输出：

```jinja
The time is {{ now().hour }}:{{ now().minute }}
Today is day {{ now().day }} of month {{ now().month }}
```

输出（`string`）：

```text
The time is 14:30
Today is day 15 of month 3
```

### 使用 strftime 进行格式化

您可以使用 Python 的 `strftime` 方法以任意方式格式化日期和时间。

```jinja
{{ now().strftime("%H:%M") }}
```

输出（`string`）：`14:30`

```jinja
{{ now().strftime("%A, %B %d") }}
```

输出（`string`）：`Friday, March 15`

## 需要了解的事项

- 使用 `now()` 的模板每分钟重新求值一次，而不是持续进行。条件中的秒级精度不会立即响应。
- 返回的 datetime 带有时区信息，并使用 Home Assistant 中配置的时区。当您需要 UTC 时，请使用 [`utcnow()`](/home-assistant/template-functions/utcnow/)。
- `weekday()` 返回 0 表示周一，到 6 表示周日，而不是从 1 开始。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 检查是否为工作日

在 条件 中使用此功能，使 自动化 仅在工作日运行。`weekday()` 方法返回 0 表示周一，到 6 表示周日。

```jinja
{{ now().weekday() < 5 }}
```

输出（`boolean`）：`true`

### 仅在特定时间段内运行

将 自动化 限制为仅在白天时段运行。

```yaml
condition:
  - condition: template
    value_template: >
      {{ 8 <= now().hour < 22 }}
```

### 计算自某个事件以来经过的秒数

了解自前门 状态 上次变化以来已经过去了多少秒。可用于检查某件事是否最近发生过。

```jinja
{{
  (now() - states.binary_sensor.front_door.last_changed)
  .total_seconds() | int
}}
```

输出（`integer`）：`3847`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [当前 UTC 日期和时间：utcnow](/home-assistant/template-functions/utcnow/) - 返回当前的 UTC 日期和时间。




- [在指定时间：today_at](/home-assistant/template-functions/today_at/) - 返回今天的日期与指定时间的组合。




- [转换为 UNIX 时间戳：as_timestamp](/home-assistant/template-functions/as_timestamp/) - 将日期时间对象或字符串转换为 UNIX 时间戳。




- [人类可读的时间间隔：time_since](/home-assistant/template-functions/time_since/) - 返回一个人类可读的字符串，描述自某个日期时间以来经过了多少时间。
