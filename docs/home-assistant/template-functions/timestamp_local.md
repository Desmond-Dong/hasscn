---
title: 将时间戳格式化为本地时间：timestamp_local
function_name: timestamp_local
description: 将 UNIX 时间戳格式化为本地日期时间字符串。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: datetime
return_type: string
limited: true
since: 0.7
related_functions:
  - timestamp_utc
  - timestamp_custom
  - as_timestamp
  - as_local
search: false
---

# 将时间戳格式化为本地时间：timestamp_local

`timestamp_local` 过滤器将 UNIX 时间戳格式化为本地时区的日期时间字符串。它以标准的类 ISO 格式返回日期和时间，并自动从 UTC 转换为 Home Assistant 中配置的时区。

这是一种无需指定格式字符串即可将 UNIX 时间戳转换为可读的本地日期和时间的快捷方式。如果需要自定义格式，请改用 [`timestamp_custom`](/home-assistant/template-functions/timestamp_custom/)。如果需要 UTC 表示形式，请使用 [`timestamp_utc`](/home-assistant/template-functions/timestamp_utc/)。此过滤器对于显示以 UNIX 时间戳形式提供时间的传感器属性或 API 响应特别有用。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

示例使用的时区为 UTC+1。

**作为过滤器**

```jinja
{{ 1710510600 | timestamp_local }}
```

输出（`string`）：`2024-03-15T14:50:00+01:00`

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
value | timestamp_local(
    default: Any,
) -> str | Any
```

### 函数参数

以下参数可以提供给此过滤器。

- **`default`**（`any`，可选）：格式化失败时返回的值，例如 `"unknown"`。如果省略 `default` 且格式化失败，`timestamp_local` 将引发错误，模板也会失败。

## 使用默认值

如果输入可能不是有效的时间戳，请提供默认值以避免错误。`float(none)` 会将无效文本转换为 `none`，因此会使用默认值。

```jinja
{{ "invalid" | float(none) | timestamp_local(default="unknown") }}
```

输出（`string`）：`unknown`

## 需要了解的内容

- 输入必须是 UNIX 时间戳（秒数）。请先将日期时间对象通过 [`as_timestamp`](/home-assistant/template-functions/as_timestamp/) 转换。
- 结果是字符串，而不是日期时间对象。要进行日期时间运算，请改用 [`as_local`](/home-assistant/template-functions/as_local/)。
- 输入必须是数字，而不是文本。诸如 `"1700000000"` 之类的数字字符串也会失败。请先使用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 转换状态。
- 如果没有 `default`，当输入不是数字时，过滤器会引发错误。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 显示传感器的最后变更时间

将实体的最后变更时间戳转换为可读的本地时间字符串。

```jinja
{{ as_timestamp(states.sensor.temperature.last_changed) | timestamp_local }}
```

输出（`string`）：`2024-03-15T14:30:00+01:00`

### 将当前时间显示为格式化字符串

将当前 UNIX 时间戳转换为本地日期时间字符串。

```jinja
{{ as_timestamp(now()) | timestamp_local }}
```

输出（`string`）：`2024-03-15T14:30:00+01:00`

### 在通知中使用

在 通知 消息中包含格式化的本地时间戳。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          Motion detected at
          {{
            as_timestamp(states.binary_sensor.motion.last_changed)
            | timestamp_local
          }}
```

</details>

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [将时间戳格式化为 UTC 时间：timestamp_utc](/home-assistant/template-functions/timestamp_utc/) - 将 UNIX 时间戳格式化为 UTC 日期时间字符串。




- [使用自定义格式格式化时间戳：timestamp_custom](/home-assistant/template-functions/timestamp_custom/) - 使用自定义格式将 UNIX 时间戳格式化为字符串。




- [转换为 UNIX 时间戳：as_timestamp](/home-assistant/template-functions/as_timestamp/) - 将日期时间对象或字符串转换为 UNIX 时间戳。




- [转换为本地时区：as_local](/home-assistant/template-functions/as_local/) - 将 datetime 对象转换到您的本地时区。
