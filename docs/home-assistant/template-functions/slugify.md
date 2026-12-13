---
title: 转换为 slug 格式：slugify
function_name: slugify
description: 将字符串转换为 slug 格式，可指定分隔符字符。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: strings
return_type: string
limited: true
since: 0.117
related_functions:
  - urlencode
  - ordinal
search: false
---

# 转换为 slug 格式：slugify

`slugify` 模板函数将字符串转换为 slug 格式，即一种对 URL 友好的小写文本版本，其中特殊字符被移除，空格被替换为分隔符。默认使用下划线作为分隔符，但你可以选择任何你喜欢的字符，例如连字符。

Slug 是 Home Assistant 用于实体 ID 的格式，因此当你需要动态构建或匹配实体（entity） ID 时，这个函数非常实用。例如，你可能希望将传感器的房间名称转换为实体 ID 格式，或者为自动化和脚本创建一致的命名。在生成不应包含空格或特殊字符的文件名或标识符时，它也很有用。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ slugify("Hello World!") }}
```

输出（`string`）：`hello_world`

**作为过滤器**

```jinja
{{ "Hello World!" | slugify }}
```

输出（`string`）：`hello_world`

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
slugify(
    value: str,
    separator: str = "_",
) -> str
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`string`，必需）：要转换为 slug 的字符串。特殊字符会被移除，空格会被替换为分隔符，结果会转换为小写。
- **`separator`**（`string`，可选，默认 `"_"`）：单词之间使用的字符。默认为下划线（`_`）。

## 使用自定义分隔符

你可以使用连字符或任何其他字符作为分隔符，代替默认的下划线。

**使用连字符作为分隔符**

```jinja
{{ slugify("Living Room Light", "-") }}
```

输出（`string`）：`living-room-light`

## 了解更多

- 默认分隔符是下划线，与 Home Assistant 实体 ID 格式一致。
- 无论输入大小写如何，结果始终为小写。
- 带重音符号的字符会尽可能转换为对应的纯 ASCII 字符。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 根据房间名称构建实体 ID

将人类可读的房间名称转换为实体 ID 格式，以便用于查找实体。

```jinja
{{ "light." ~ slugify("Kitchen Ceiling") }}
```

输出（`string`）：`light.kitchen_ceiling`

### 根据用户输入创建一致的标识符

在处理来自文本辅助元素（helper）或其他来源的输入时，将其转换为干净的 slug 以便在模板中使用。

```jinja
{% set room = states("input_text.room_name") %}
sensor.temperature_{{ slugify(room) }}
```

输出（`string`）：`sensor.temperature_living_room`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [对值进行 URL 编码：urlencode](/home-assistant/template-functions/urlencode/) - 对由值组成的字典进行 URL 编码，以便在 HTTP 请求中使用。




- [将数字转换为序数词：ordinal](/home-assistant/template-functions/ordinal/) - 将数字转换为其序数词字符串表示形式（1st、2nd、3rd 等等）。
