---
title: 生成数字序列：range
function_name: range
description: 生成一个数字序列，类似于 Python 的 range()。常用于循环特定次数。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: functional
return_type: list
limited: true
since: 0.7
related_functions:
  - zip
  - random
search: false
---

# 生成数字序列：range

`range` 模板函数用于生成一个数字序列。它的用法与 Python 内置的 `range()` 函数完全相同。你可以只传入一个结束值，得到从 0 开始到（但不包含）该值的数字，也可以提供起始值、结束值和步长值，以完全控制序列的生成。

这是 Home Assistant 模板中最常用的函数之一，尤其当你需要循环特定次数或生成一系列带编号的值时。例如，你可能想检查一组带编号的实体、重复某个动作一定次数，或按固定间隔构建一个值列表。由于 `range` 是惰性生成值的，你可能需要通过 `| list` 管道来查看完整输出。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ range(5) | list }}
```

输出（`list`）：`[0, 1, 2, 3, 4]`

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
range(
    stop: int,
) -> generator[int]

range(
    start: int,
    stop: int,
    step: int = 1,
) -> generator[int]
```

### 函数参数

以下参数可以提供给此函数。

- **`start`**（`integer`，可选，默认 `0`）：序列的起始数字。当只给出结束值时，默认为 `0`。
- **`stop`**（`integer`，必需）：序列的结束。结束值不包含在输出中。
- **`step`**（`integer`，可选，默认 `1`）：序列中每个数字之间的增量。默认为 `1`。可以为负数以向下计数。

## 指定起始值和结束值

生成从 0 以外的某个值开始的数字。

**数字 1 到 5**

```jinja
{{ range(1, 6) | list }}
```

输出（`list`）：`[1, 2, 3, 4, 5]`

## 使用步长值

以自定义增量生成每隔一个数字的序列。

**10 以下的偶数**

```jinja
{{ range(0, 10, 2) | list }}
```

输出（`list`）：`[0, 2, 4, 6, 8]`

## 向下计数

使用负步长进行反向计数。

**倒计时**

```jinja
{{ range(5, 0, -1) | list }}
```

输出（`list`）：`[5, 4, 3, 2, 1]`

## 需要知道

- 结束值是排他的，因此 `range(1, 5)` 会生成 `1, 2, 3, 4`。
- 添加 [`| list`](/home-assistant/template-functions/list/) 以将 range 具体化，用于长度检查或打印。生成器无法重复使用。
- 向下计数需要负步长。使用默认步长的 `range(5, 0)` 会返回空序列。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 检查一组带编号的实体

遍历一系列带编号的 传感器，找出哪些处于活动状态。

```jinja
{% for i in range(1, 5) %}
  {% set entity = "binary_sensor.zone_" ~ i %}
  {% if is_state(entity, "on") %}
    Zone {{ i }} is active
  {% endif %}
{% endfor %}
```

输出（`string`）：

```text
Zone 2 is active
Zone 4 is active
```

### 统计打开的窗户

将 `range` 与 [`namespace`](/home-assistant/template-functions/namespace/) 结合使用，统计有多少个带编号的窗户传感器处于打开状态。

```jinja
{% set ns = namespace(count=0) %}
{% for i in range(1, 7) %}
  {% if is_state("binary_sensor.window_" ~ i, "on") %}
    {% set ns.count = ns.count + 1 %}
  {% endif %}
{% endfor %}
{{ ns.count }} windows open
```

输出（`string`）：`2 windows open`

### 构建百分比条

根据传感器数值创建基于文本的进度指示器。

```jinja
{% set level = states("sensor.battery_level") | int(0) %}
{% set filled = (level / 10) | round(0) | int %}
[
{%- for i in range(10) -%}
  {% if i < filled %}#{% else %}-{% endif %}
{%- endfor -%}
] {{ level }}%
```

输出（`string`）：`[######----] 60%`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [组合可迭代对象：zip](/home-assistant/template-functions/zip/) - 将多个可迭代对象按位置配对，压缩成一个元组列表。




- [选择随机值：random](/home-assistant/template-functions/random/) - 从列表中随机选择一个值。每次模板求值时都会返回不同的值。
