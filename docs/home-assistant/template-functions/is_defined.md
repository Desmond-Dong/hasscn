---
title: 要求值已定义：is_defined
function_name: is_defined
description: 如果值未定义则强制产生模板错误，确保变量在使用前已存在。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: type
return_type: any
limited: true
since: 0.7
related_functions:
  - has_value
  - typeof
  - is_number
search: false
---

# 要求值已定义：is_defined

`is_defined` 过滤器检查一个值是否未定义，如果未定义则强制产生模板错误。如果值已定义，则原样通过。这是一种安全机制，用于尽早发现拼写错误和缺失的变量，而不是让它们静默地产生空字符串。

默认情况下，Home Assistant 对未定义变量的处理比较宽松，这意味着拼写错误的变量名会产生一个空字符串而不是错误。虽然这对较小的 模板 很方便，但会使调试变得非常困难。如果你写的是 `{{ sensr.temperature }}` 而不是 `{{ sensor.temperature }}`，你会得到一个空白值，却没有任何迹象表明出了问题。`is_defined` 过滤器让你可以针对特定变量选择启用严格检查，从而立即得到指向问题的错误。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ my_variable | is_defined }}
```

输出（`any`）：`the value of my_variable`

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
is_defined(
    value: Any,
) -> Any
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`any`，必需）：要检查的值。如果该值是一个 `Undefined` 对象，则会引发错误。否则，该值将原样返回。

## 工作原理

当你在模板中引用一个不存在的变量时，它会变成一个 `Undefined` 对象。通常，它会静默地渲染为空字符串。`is_defined` 过滤器会检测到这种情况并改为引发错误，使问题显现出来。

**如果 my_var 不存在则引发错误**

```jinja
{{ my_var | is_defined }}
```

:::tip
此过滤器在 脚本 和 自动化 中最为有用，因为在那里变量是从外部传入的。它帮助你发现所需变量未被提供的情况。
:::

## 注意事项

- 它会对未定义的输入引发错误，这与大多数过滤器相反。请有意地使用它来强制要求变量必须存在。
- 设置为 `None` 的值被视为已定义，会无错误地通过。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 校验脚本变量

在使用之前，确保所需的变量已传入 脚本。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          Reminder: {{ message | is_defined }}
```

</details>

如果在调用脚本时未提供 `message` 变量，这将引发一个明确的错误，而不是发送一条空通知。

### 保护多个变量

在模板开头对你所依赖的每个变量应用 `is_defined`。

```jinja
{% set name = target_name | is_defined %}
{% set room = target_room | is_defined %}
{{ name }} is in the {{ room }}
```

输出（`string`）：`Alice is in the Kitchen`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [检查实体是否有值：has_value](/home-assistant/template-functions/has_value/) - 测试实体是否存在并具有有效状态（不是 unavailable 或 unknown）。




- [获取值的类型：typeof](/home-assistant/template-functions/typeof/) - 以字符串形式返回值的类型名称。




- [测试值是否为数字：is_number](/home-assistant/template-functions/is_number/) - 测试某个值是否可以转换为有限数字。
