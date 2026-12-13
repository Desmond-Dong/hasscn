---
title: 转换为本地时区：as_local
function_name: as_local
description: 将 datetime 对象转换到您的本地时区。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: datetime
return_type: datetime
limited: true
since: 0.7
related_functions:
  - now
  - utcnow
  - as_datetime
  - as_timestamp
search: false
---

# 转换为本地时区：as_local

`as_local` 模板函数会将 datetime 对象转换为您的本地时区，该时区在 Home Assistant 中配置。如果您的 datetime 使用 UTC 或任何其他时区，`as_local` 会将其调整到您的本地时间，以便正确显示给您。

Home Assistant 中的许多 实体 以 UTC 存储其时间戳。当您在仪表盘上显示这些值或在 通知 中使用它们时，通常希望显示您时钟上的时间，而不是 UTC 时间。`as_local` 会处理此转换。例如，如果某个传感器报告其最后更新时间为 13:30 UTC，而您居住在 CET（UTC+1），`as_local` 会将其转换为 14:30。它还会正确处理夏令时变更。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ as_local(utcnow()) }}
```

输出（`datetime`）：`2024-03-15 14:30:00.123456+01:00`

**作为过滤器**

```jinja
{{ utcnow() | as_local }}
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
as_local(
    value: datetime,
) -> datetime
```

### 函数参数

可以向此函数提供以下参数。

- **`value`**（`datetime`，必需）：要转换为本地时区的 datetime 对象。必须是 datetime 对象，而不是字符串。如果您的值是字符串，请先使用 [`as_datetime`](/home-assistant/template-functions/as_datetime/)。

## 转换 UTC 实体时间戳

`last_changed` 和 `last_updated` 等实体属性以 UTC 存储。将它们转换为本地时间以便显示。

```jinja
{{ states.binary_sensor.front_door.last_changed | as_local }}
```

输出（`datetime`）：`2024-03-15 14:30:00.123456+01:00`

## 注意事项

- 输入必须是 datetime 对象，而不是字符串。如果您的值是字符串，请先通过 [`as_datetime`](/home-assistant/template-functions/as_datetime/) 处理。
- 朴素 datetime（naive datetime，不含时区信息）会被视为您的 Home Assistant 时区中的本地时间。`as_local` 会添加该时区而不更改时间。
- 夏令时转换会根据 Home Assistant 配置的时区自动处理。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 以本地格式显示最后更改时间

显示传感器上次更改的时间，并按本地时间格式化。

```jinja
{{ (states.sensor.temperature.last_changed | as_local).strftime("%H:%M") }}
```

输出（`string`）：`14:30`

### 将 UTC datetime 字符串转换为本地时间

首先使用 [`as_datetime`](/home-assistant/template-functions/as_datetime/) 解析字符串，然后转换为本地时间。

```jinja
{{ as_datetime("2024-03-15T13:30:00+00:00") | as_local }}
```

输出（`datetime`）：`2024-03-15 14:30:00+01:00`

### 显示下一个计划事件的本地时间

将来自 传感器 的 UTC 事件时间转换到您的本地时区，以便在通知中显示。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          Next appointment at
          {{
            (as_datetime(states("sensor.next_appointment")) | as_local)
            .strftime("%H:%M")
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



- [当前本地日期和时间：now](/home-assistant/template-functions/now/) - 返回您所在本地时区的当前日期和时间。




- [当前 UTC 日期和时间：utcnow](/home-assistant/template-functions/utcnow/) - 返回当前的 UTC 日期和时间。




- [转换为日期时间：as_datetime](/home-assistant/template-functions/as_datetime/) - 将字符串或时间戳转换为日期时间对象。




- [转换为 UNIX 时间戳：as_timestamp](/home-assistant/template-functions/as_timestamp/) - 将日期时间对象或字符串转换为 UNIX 时间戳。
