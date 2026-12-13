---
title: 设置默认值：default
function_name: default
description: 如果变量未定义，则提供回退值。可选地还会替换 none、空值和 false 值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: type
return_type: any
limited: true
since: 0.7
related_functions:
  - defined
  - undefined
  - none
  - iif
search: false
---

# 设置默认值：default

当应用 `default` 过滤器的变量未定义时，`default` 过滤器会返回回退值。如果可选的 `boolean` 参数设置为 `true`，它还会替换假值（空字符串、`0`、`false`、`none` 和空集合）。这是最常用的模板过滤器之一。

在 Home Assistant 模板中，你经常需要处理可能因上下文而存在或不存在的变量。例如，触发器 变量仅在 自动化 实际运行时才可用，而来自 `{% set %}` 块的自定义变量可能有条件地定义。`default` 过滤器让你能够编写稳健的模板，即使某些输入缺失或为空，也始终能生成可用的值。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ my_variable | default("fallback") }}
```

输出（`string`）：`fallback`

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
value | default(
    default_value: Any = "",
    boolean: bool = false,
) -> Any
```

### 函数参数

以下参数可传递给此过滤器。

- **`default_value`**（`any`，可选，默认 `""`）：当输入未定义（或当 `boolean` 为 `true` 时为假值）时要返回的值。默认为空字符串。
- **`boolean`**（`boolean`，可选，默认 `false`）：如果为 `true`，过滤器还会将假值（`false`、`0`、`none`、空字符串和空集合）替换为默认值。如果为 `false`（默认值），则只替换未定义的变量。

## 处理未定义变量

当变量尚未定义时，`default` 过滤器会返回回退值，而不是引发错误。

**未定义变量获得回退值**

```jinja
{{ undefined_var | default("no value") }}
```

输出（`string`）：`no value`

## 使用布尔模式替换假值

当 `boolean` 设置为 `true` 时，过滤器还会替换空字符串、`0`、`false`、`none` 和空列表。

**布尔模式下空字符串被替换**

```jinja
{{ "" | default("empty!", true) }}
```

输出（`string`）：`empty!`

**布尔模式下零被替换**

```jinja
{{ 0 | default(42, true) }}
```

输出（`integer`）：`42`

## 须知

- 如果不使用 `boolean=true`，默认值只对未定义变量生效。`None`、空字符串和 `0` 会原样通过。
- `default_value` 的默认值是空字符串，而不是 `None`。
- `default` 无法保护未定义值上的属性链。例如，如果 `trigger` 未定义，`{{ trigger.to_state.state | default("unknown") }}` 会在 `default` 运行前引发错误。
- 这不会捕获 `unavailable` 或 `unknown` 实体状态，因为它们是已定义的字符串。对于这些情况，请结合使用 [`has_value`](/home-assistant/template-functions/has_value/) 或 [`float`](/home-assistant/template-functions/float/)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 安全访问触发器数据

触发器 变量仅在 自动化 运行时才可用。在自动化之外测试模板时，`trigger` 未定义。此时读取 `trigger.to_state` 会在 `default` 运行前引发错误。某些触发器也没有 `to_state`，例如当你选择 **运行动作** 时。而当实体被移除时，`to_state` 为 `none`。此示例涵盖所有三种情况。`default(none)` 会将缺失的 `to_state` 转换为 `none`，因此日志中不会出现警告。

**安全访问触发器状态**

```jinja
{% set to_state = trigger.to_state | default(none)
     if trigger is defined else none %}
{{ to_state.state if to_state else "unknown" }}
```

输出（`string`）：`unknown`

### 提供默认传感器值

当实体可能没有特定属性时，提供合理的默认值。`state_attr` 对缺失的属性返回 `none`。将 `true` 作为第二个参数传入，以便 `default` 也替换 `none`。

```jinja
{{
  state_attr("climate.living_room", "preset_mode")
  | default("none", true)
}}
```

输出（`string`）：`comfort`

### 数值状态的回退值

`states` 始终返回文本，即使实体缺失也是如此。在这种情况下它返回 `unknown`，因此 `default` 没有可替换的内容。为确保计算不会失败，请改用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 的默认参数。

```jinja
{{ states("sensor.temperature") | float(0) + 5 }}
```

输出（`float`）：`26.5`

### 在自动化动作中使用

当名称未设置时，设置一条带有回退问候语的通知消息。空的文本辅助元素的状态为空字符串。将 `true` 作为第二个参数传入，以便 `default` 也替换空字符串。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          Hello {{ states("input_text.user_name") | default("friend", true) }}!
```

</details>

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [测试是否已定义：defined](/home-assistant/template-functions/defined/) - 测试某个变量是否已定义（而非未定义）。




- [测试是否未定义：undefined](/home-assistant/template-functions/undefined/) - 测试变量是否未定义。




- [Test if none: none](/home-assistant/template-functions/none/) - 测试一个值是否为 None。




- [立即 if（三元表达式）：iif](/home-assistant/template-functions/iif/) - 在单个表达式中实现基本 if/else 逻辑的简写方式。
