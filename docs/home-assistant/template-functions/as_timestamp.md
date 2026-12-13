---
title: 转换为 UNIX 时间戳：as_timestamp
function_name: as_timestamp
description: 将日期时间对象或字符串转换为 UNIX 时间戳。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: datetime
return_type: float
limited: true
since: 0.7
related_functions:
  - as_datetime
  - now
  - utcnow
  - timestamp_custom
  - timestamp_local
  - timestamp_utc
search: false
---

# 转换为 UNIX 时间戳：as_timestamp

`as_timestamp` 模板函数会将 datetime 对象或日期/时间字符串转换为 UNIX 时间戳。结果是一个浮点数，表示自 1970 年 1 月 1 日（UNIX 纪元）以来经过的秒数。

当你需要对日期和时间进行算术运算时，UNIX 时间戳很有用，因为它们是普通数字，可以相加、相减和比较。例如，你可以将两个时间戳相减，以求出两个事件之间相隔的秒数，或者加上若干秒来求出未来的时间。许多外部服务和 API 也期望使用这种格式的时间戳。你可以使用 [`timestamp_custom`](/home-assistant/template-functions/timestamp_custom/)、[`timestamp_local`](/home-assistant/template-functions/timestamp_local/) 或 [`as_datetime`](/home-assistant/template-functions/as_datetime/) 将结果转换回可读的日期。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ as_timestamp("2024-03-15T14:50:00+01:00") }}
```

输出（`float`）：`1710510600.0`

**作为过滤器**

```jinja
{{ "2024-03-15T14:50:00+01:00" | as_timestamp }}
```

输出（`float`）：`1710510600.0`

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
as_timestamp(
    value: datetime | str,
    default: Any,
) -> float | Any
```

### 函数参数

以下参数可提供给此函数。

- **`value`**（`[string, datetime]`，必需）：要转换的日期时间对象或日期/时间字符串。字符串必须采用可识别的日期/时间格式（例如 ISO 8601）。
- **`default`**（`any`，可选）：转换失败时要返回的值，例如 `0`。如果省略 `default` 且转换失败，`as_timestamp` 会引发错误，模板会失败。

## 转换当前时间

你可以转换 [`now`](/home-assistant/template-functions/now/) 或 [`utcnow`](/home-assistant/template-functions/utcnow/) 来获取当前 UNIX 时间戳。

```jinja
{{ as_timestamp(now()) }}
```

输出（`float`）：`1710510600.0`

## 使用默认值

如果输入可能无效，请提供默认值以避免错误。

```jinja
{{ as_timestamp("not a date", default=0) }}
```

输出（`float`）：`0`

## 注意事项

- 结果是表示秒数的 UNIX 时间戳（浮点数），而不是毫秒。
- 如果没有默认值，无法解析的字符串会引发错误。
- 两个时间戳相减会得到一个以秒为单位的持续时间，可以直接与数值阈值进行比较。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 实体上次更改后的秒数

计算自传感器的 状态 上次更改以来已经过去了多少秒。

```jinja
{{
  (as_timestamp(now())
   - as_timestamp(states.binary_sensor.front_door.last_changed))
  | int
}}
```

输出（`integer`）：`3847`

### 检查某事是否在过去 5 分钟内发生

判断前门是否在过去 300 秒内打开过。

```jinja
{{
  (as_timestamp(now())
   - as_timestamp(states.binary_sensor.front_door.last_changed))
  < 300
}}
```

输出（`boolean`）：`true`

### 格式化时间戳以供显示

将日期时间字符串转换为 UNIX 时间戳，然后使用 [`timestamp_custom`](/home-assistant/template-functions/timestamp_custom/) 对其进行格式化。

```jinja
{{
  as_timestamp("2024-03-15T14:30:00+01:00")
  | timestamp_custom("%H:%M")
}}
```

输出（`string`）：`14:30`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::



















## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [转换为日期时间：as_datetime](/home-assistant/template-functions/as_datetime/) - 将字符串或时间戳转换为日期时间对象。




- [当前本地日期和时间：now](/home-assistant/template-functions/now/) - 返回您所在本地时区的当前日期和时间。




- [当前 UTC 日期和时间：utcnow](/home-assistant/template-functions/utcnow/) - 返回当前的 UTC 日期和时间。




- [使用自定义格式格式化时间戳：timestamp_custom](/home-assistant/template-functions/timestamp_custom/) - 使用自定义格式将 UNIX 时间戳格式化为字符串。




- [将时间戳格式化为本地时间：timestamp_local](/home-assistant/template-functions/timestamp_local/) - 将 UNIX 时间戳格式化为本地日期时间字符串。




- [将时间戳格式化为 UTC 时间：timestamp_utc](/home-assistant/template-functions/timestamp_utc/) - 将 UNIX 时间戳格式化为 UTC 日期时间字符串。
