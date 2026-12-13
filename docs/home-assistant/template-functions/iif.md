---
title: 立即 if（三元表达式）：iif
function_name: iif
description: 在单个表达式中实现基本 if/else 逻辑的简写方式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: functional
return_type: any
limited: true
since: 2021.12
related_functions:
  - is_state
  - states
search: false
---

# 立即 if（三元表达式）：iif

`iif` 模板函数是 if/else 逻辑的简写形式。给它一个条件和两个值，条件为真时返回第一个值，为假时返回第二个值。可以把它想象成问一个是/否问题：_"这是真的吗？如果是，给我这个。如果不是，给我那个。"_

在 Home Assistant 的许多地方，你会希望根据某个事物的当前 状态 来改变显示或发送的内容。也许你想让 通知 根据实际状态显示 _"车库是开着的"_ 或 _"车库是关着的"_。或者你想在家时把灯光亮度设为 100，离家时设为 30。或者在仪表盘上显示 _"已布防"_ 或 _"已撤防"_。这些都是基于条件在两个值之间做选择，而 `iif` 正是为此而设计的。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ iif(states("sensor.temperature") | float > 25, "warm", "cool") }}
```

输出（`string`）：`warm`

**作为过滤器**

```jinja
{{ is_state("binary_sensor.front_door", "on") | iif("open", "closed") }}
```

输出（`string`）：`open`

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
iif(
    condition: Any,
    if_true: Any = True,
    if_false: Any = False,
    if_none: Any = None,
) -> Any
```

### 函数参数

可以为该函数提供以下参数。

- **`condition`**（`any`，必需）：要作为布尔值进行求值的值。真值返回 `if_true`，假值返回 `if_false`。
- **`if_true`**（`any`，可选，默认 `True`）：条件为真时返回的值。
- **`if_false`**（`any`，可选，默认 `False`）：条件为假时返回的值。
- **`if_none`**（`any`，可选）：条件为 `None` 时返回的值。如果未提供，`None` 将被视为假值并返回 `if_false`。

## 与 if 块的比较

`iif` 用单个表达式替代了多行的 `{% if %}` 块。以下两个 模板 产生相同的结果：

**使用 if 块**

```jinja
{% if is_state("binary_sensor.front_door", "on") %}
  open
{% else %}
  closed
{% endif %}
```

输出（`string`）：`open`

**使用 iif**

```jinja
{{ is_state("binary_sensor.front_door", "on") | iif("open", "closed") }}
```

输出（`string`）：`open`

当你需要在两个值之间做选择时，使用 `iif`。对于包含多个分支的更复杂逻辑，请改用 `{% if %}` / `{% elif %}` / `{% else %}`。

## 需要了解的事项

- 所有参数都会被求值，即使是没有被返回的那个分支。当某个分支可能引发错误时，请使用 `if`/`else` 块。
- 只有在你传入 `if_none` 时，`None` 才会被单独处理。否则它会被视为假值。
- 像 `0`、空字符串和空列表这样的值都是假值，因此它们会返回 `if_false`，而不是 `if_none`。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 注意事项

### 所有参数总是会被求值

与 `{% if %}` 块不同，`iif` 在决定返回哪个值之前会对_所有_参数进行求值。这意味着无论条件如何，`if_true` 和 `if_false` 的值都会被计算。

在实践中，这很少成为问题，因为大多数参数都是普通的字符串或数字。但如果你的参数包含可能失败的表达式，请注意这一点：

**这可能会导致错误**

```jinja
{{
  has_value("sensor.temperature")
  | iif(
      states("sensor.temperature") | float,
      "unavailable"
    )
}}
```

在这种情况下，请改用 `{% if %}` 块：

**更安全的替代方案**

```jinja
{% if has_value("sensor.temperature") %}
  {{ states("sensor.temperature") | float }}
{% else %}
  unavailable
{% endif %}
```

### None 与其他假值的区别

像 `0`、空字符串和 `false` 这样的值都是假值。它们返回 `if_false` 的值，而不是 `if_none` 的值。只有字面量 `None` 才会触发 `if_none` 参数。如果你需要区分 `0` 和 `None`，必须使用 `if_none` 参数。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 动态通知消息

发送一条通知，其消息内容根据车库门的状态而变化。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The garage door is
          {{ is_state("cover.garage", "open") | iif("open", "closed") }}.
          {{
            is_state("cover.garage", "open")
            | iif("You might want to close it.", "")
          }}
```

</details>

### 处理 None 值

默认情况下，`None` 被视为假值并返回 `if_false` 的值。使用第三个参数可以单独处理 `None`。当传感器的属性可能不存在时，这非常有用。

```jinja
{{
  state_attr("sensor.weather", "temperature")
  | iif("has temp", "no temp", "sensor unavailable")
}}
```

这将返回：
- 当属性为真值（如 `21.5`）时返回 `has temp`
- 当属性为假值（如 `0`）时返回 `no temp`
- 当属性为 `None`（不存在）时返回 `sensor unavailable`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [测试实体状态：is_state](/home-assistant/template-functions/is_state/) - 测试实体（entity）是否处于特定状态。




- [获取实体状态：states](/home-assistant/template-functions/states/) - 返回实体的状态值，或让你遍历所有实体状态。
