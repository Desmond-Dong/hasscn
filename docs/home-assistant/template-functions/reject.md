---
title: 按测试移除条目：reject
function_name: reject
description: 过滤列表，移除通过给定测试的条目。与 select 相反。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: iterable
limited: true
since: 0.7
related_functions:
  - select
  - rejectattr
  - selectattr
  - map
search: false
---

# 按测试移除条目：reject

`reject` 过滤器与 [`select`](/home-assistant/template-functions/select/) 相反。它遍历列表并移除通过给定测试的条目，只保留未通过的条目。

当描述想要排除的内容比描述想要保留的内容更容易时，这非常有用。例如，您可能想从列表中移除所有零值、排除不可用的状态，或过滤掉空字符串。与其编写带有取反条件的复杂 [`select`](/home-assistant/template-functions/select/)，`reject` 让您能够直接、清晰地表达排除逻辑。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ [1, 2, 3, 4, 5] | reject("greaterthan", 3) | list }}
```

输出（`list`）：`[1, 2, 3]`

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
reject(
    value: list,
    *args: str,
) -> iterable
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`list`，必需）：要过滤的条目列表。
- **`args`**（`string`，可选）：以字符串形式表示的测试名称，后面可选跟测试的参数。如果未提供测试，则移除为真值（truthy）的条目。常用测试包括 `equalto`、`greaterthan`、`lessthan`、[`string`](/home-assistant/template-functions/string/)、`number`、[`contains`](/home-assistant/template-functions/contains/) 和 [`is_number`](/home-assistant/template-functions/is_number/)。

## 按真值排除

当未指定测试时，`reject` 移除为真值（truthy）的条目，只保留假值（falsy）。

```jinja
{{ [0, 1, "", "hello", none, true] | reject | list }}
```

输出（`list`）：`[0, '', None]`

## 排除特定值

**移除不可用的状态**

```jinja
{{
  ["on", "off", "unavailable", "on", "unknown"]
  | reject("equalto", "unavailable") | list
}}
```

输出（`list`）：`['on', 'off', 'on', 'unknown']`

## 需要知道

- 返回的是可迭代对象（iterable），而不是列表。在与 [`length`](/home-assistant/template-functions/length/)、[`first`](/home-assistant/template-functions/first/) 一起使用或循环两次之前，请先添加 [`| list`](/home-assistant/template-functions/list/)。
- 不带测试时，真值条目会被移除。零、空字符串和 `None` 会被保留，因为它们是假值。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 求平均值前移除零值

排除可能使平均值计算产生偏差的零读数。

```jinja
{{
  [21.5, 0, 19.8, 22.3, 0]
  | reject("equalto", 0)
  | list
  | average
  | round(1)
}}
```

输出（`float`）：`21.2`

### 排除非数值

在执行计算之前移除不是有效数字的值。

```jinja
{{
  expand("sensor.temperature_sensors")
  | map(attribute="state")
  | reject("in", ["unavailable", "unknown"])
  | map("float")
  | list
}}
```

输出（`list`）：`[21.5, 19.8, 22.3]`

### 移除空字符串

通过移除空或空白条目来清理列表。

```jinja
{% set items = ["kitchen", "", "bedroom", "", "hall"] %}
{{ items | reject("equalto", "") | list }}
```

输出（`list`）：`["kitchen", "bedroom", "hall"]`

### 排除异常值

移除超出合理范围的温度读数。

```jinja
{{
  [21.5, 19.8, -40.0, 22.3, 99.9]
  | reject("greaterthan", 50)
  | reject("lessthan", -20)
  | list
}}
```

输出（`list`）：`[21.5, 19.8, 22.3]`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [按测试筛选条目：select](/home-assistant/template-functions/select/) - 筛选列表，仅保留通过给定测试的条目。




- [按属性测试移除条目：rejectattr](/home-assistant/template-functions/rejectattr/) - 过滤一个列表，移除指定属性通过测试的条目。selectattr 的反向操作。




- [按属性筛选条目的测试：selectattr](/home-assistant/template-functions/selectattr/) - 筛选列表，仅保留指定属性通过测试的条目。




- [转换列表项：map](/home-assistant/template-functions/map/) - 对列表中的每个项目应用过滤器，或从每个项目中提取属性。
