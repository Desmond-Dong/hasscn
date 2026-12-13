---
title: 首字母大写：capitalize
function_name: capitalize
description: 将字符串的首字符转换为大写，并将其余字符转换为小写。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: strings
return_type: string
limited: true
since: 0.7
related_functions:
  - lower
  - upper
  - title
search: false
---

# 首字母大写：capitalize

`capitalize` 过滤器将字符串的首个字符转换为大写，并将所有其余字符转换为小写。
当你希望确保显示时使用一致的句首大写格式时，这会很有用。例如，你可能希望将 传感器 状态如 `OPEN` 或 `closed` 规范化为更整洁的 `Open` 或 `Closed` 格式，以便在通知或仪表盘卡片中使用。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ "hello WORLD" | capitalize }}
```

输出（`string`）：`Hello world`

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
capitalize(
    value: str,
) -> str
```

### 函数参数

可以向此函数提供以下参数。

- **`value`**（`string`，必需）：要首字母大写的字符串。首个字符转换为大写，其余字符转换为小写。

## 须知

- 只有最开头的第一个字符会转换为大写。字符串的其余部分始终转换为小写，即使之前包含大写字母。
- 多词的值会变成句首大写，而不是标题大写。当你希望每个单词都大写时，请使用 [`title`](/home-assistant/template-functions/title/)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 为显示而规范化传感器状态

清理实体状态，使其在通知中看起来更美观。

```jinja
{{ "The door is " ~ states("binary_sensor.front_door") | capitalize }}
```

输出（`string`）：`The door is Off`

### 格式化来自用户输入的名称

将通过文本辅助元素输入的名称规范化为句首大写。

```jinja
{{ states("input_text.greeting") | capitalize }}
```

输出（`string`）：`Hello world`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [转换为小写：lower](/home-assistant/template-functions/lower/) - 将字符串中的所有字符转换为小写。




- [转换为大写：upper](/home-assistant/template-functions/upper/) - 将字符串中的所有字符转换为大写。




- [转换为标题格式：title](/home-assistant/template-functions/title/) - 将字符串转换为标题格式，将每个单词的首字母大写。
