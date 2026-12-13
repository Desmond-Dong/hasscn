---
title: 转换为日期时间：as_datetime
function_name: as_datetime
description: 将字符串或时间戳转换为日期时间对象。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: datetime
return_type: datetime
limited: true
since: 2021.12
related_functions:
  - as_timestamp
  - datetime
  - as_local
  - as_timedelta
  - strptime
  - now
search: false
---

# 转换为日期时间：as_datetime

`as_datetime` 模板函数将日期/时间字符串或 UNIX 时间戳转换为 datetime 对象。给它一个 ISO 8601 格式的字符串（如 "2024-03-15T14:30:00"）或一个数值时间戳，它会返回一个可在模板中使用的正确日期时间。

许多 传感器 和 集成 会将日期和时间以纯文本字符串或 UNIX 时间戳的形式提供。要将这些值与 [`now`](/home-assistant/template-functions/now/) 比较、计算时间差或格式化以便显示，你需要先将它们转换为日期时间对象。`as_datetime` 会为你处理此转换。它接受 ISO 8601 格式的字符串（Home Assistant 中最常见的格式）以及数值型 UNIX 时间戳。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ as_datetime("2024-03-15T14:30:00+01:00") }}
```

输出（`datetime`）：`2024-03-15 14:30:00+01:00`

**作为过滤器**

```jinja
{{ "2024-03-15T14:30:00+01:00" | as_datetime }}
```

输出（`datetime`）：`2024-03-15 14:30:00+01:00`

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
as_datetime(
    value: str | int | float,
    default: Any,
) -> datetime | Any
```

### 函数参数

以下参数可提供给此函数。

- **`value`**（`[string, float]`，必需）：要转换为日期时间的值。可以是 ISO 8601 格式的字符串或数值型 UNIX 时间戳。
- **`default`**（`any`，可选）：转换失败时要返回的值，例如 `"unknown"`。如果省略 `default` 且输入为无效文本，`as_datetime` 会返回 `None`。对于其他无效输入，`as_datetime` 会引发错误，模板会失败。

## 从 UNIX 时间戳转换

你也可以将数值型 UNIX 时间戳（自 1970 年 1 月 1 日以来的秒数）转换为日期时间对象。

```jinja
{{ as_datetime(1710510600) }}
```

输出（`datetime`）：`2024-03-15 13:50:00+00:00`

## 使用默认值

如果输入字符串可能无效，请提供一个默认值以替代 `None`。

```jinja
{{ as_datetime("not a date", default="unknown") }}
```

输出（`string`）：`unknown`

## 须知

- 不带时区的字符串会生成不带时区的日期时间。要将其与 [`now`](/home-assistant/template-functions/now/) 比较，请添加 `| as_local` 将其视为本地时间。带偏移量或 `Z` 后缀的字符串会保留其时区。
- UNIX 时间戳按 UTC 解释，因此如果需要本地时间，请与 [`as_local`](/home-assistant/template-functions/as_local/) 串联。
- 未提供默认值时，无效文本会返回 `None`。其他无效输入（例如列表）会引发错误。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 将传感器值转换为日期时间

许多传感器将日期存储为字符串。将其转换为日期时间对象以进行比较或计算。

```jinja
{{ as_datetime(states("sensor.next_appointment")) }}
```

输出（`datetime`）：`2024-03-15 14:30:00+01:00`

### 计算距离未来事件的时间

转换来自传感器的日期字符串，并计算距离该事件还有多少小时。

```jinja
{% set event = as_datetime(states("sensor.next_appointment")) %}
{{ ((event - now()).total_seconds() / 3600) | round(1) }}
```

输出（`float`）：`3.5`

### 与 as_local 串联

通过将 `as_datetime` 与 [`as_local`](/home-assistant/template-functions/as_local/) 串联，将 UTC 日期时间字符串转换为你的本地时区。

```jinja
{{ as_datetime("2024-03-15T13:30:00+00:00") | as_local }}
```

输出（`datetime`）：`2024-03-15 14:30:00+01:00`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::



















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [转换为 UNIX 时间戳：as_timestamp](/home-assistant/template-functions/as_timestamp/) - 将日期时间对象或字符串转换为 UNIX 时间戳。




- [测试是否为 datetime：datetime](/home-assistant/template-functions/datetime_test/) - 测试一个值是否为 datetime。




- [转换为本地时区：as_local](/home-assistant/template-functions/as_local/) - 将 datetime 对象转换到您的本地时区。




- [解析持续时间字符串：as_timedelta](/home-assistant/template-functions/as_timedelta/) - 将 ISO 8601 持续时间字符串解析为 timedelta 对象。




- [解析时间字符串：strptime](/home-assistant/template-functions/strptime/) - 按指定格式将时间字符串解析为 datetime 对象。




- [当前本地日期和时间：now](/home-assistant/template-functions/now/) - 返回您所在本地时区的当前日期和时间。
