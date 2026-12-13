---
title: 创建可变命名空间：namespace
function_name: namespace
description: 创建一个可变的命名空间对象，用于在模板中的循环作用域之间存储变量。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: functional
return_type: namespace
limited: true
since: 0.7
related_functions:
  - range
  - iif
search: false
---

# 创建可变命名空间：namespace

当你尝试在 `for` 循环内计数或跟踪一个累计值时，很快就会遇到障碍：在循环内修改的变量在循环外无法保留。`namespace` 模板函数解决了这个问题。它创建一个特殊对象，其属性可以在任何作用域中修改，因此你的计数器、累计值或跟踪器在循环结束后仍能保留其值。

这是编写涉及循环的 Home Assistant 模板时最重要的函数之一。没有 `namespace`，你就无法在 `for` 循环内累计总数、跟踪最大值或构建结果并在之后使用。你可以用初始值创建命名空间，例如 `namespace(count=0, total=0)`，然后在循环内使用 `{% set ns.count = ns.count + 1 %}` 修改其属性。这些更改在循环结束后依然保留。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{% set ns = namespace(counter=0) %}
{% for i in range(3) %}
  {% set ns.counter = ns.counter + 1 %}
{% endfor %}
{{ ns.counter }}
```

输出（`integer`）：`3`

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
namespace(
    **kwargs: Any,
) -> Namespace
```

### 函数参数

以下参数可以提供给此函数。

- **`kwargs`**（`any`，可选）：任意数量的关键字参数，它们将成为命名空间对象上的属性。例如，`namespace(total=0, name="")` 会创建一个命名空间，其中 `total` 属性设置为 `0`，`name` 属性设置为空字符串。

## 为什么需要 namespace

如果没有命名空间，在循环内设置的变量不会在循环外保留。这是一个常见的困惑来源。

**不使用 namespace（无法正常工作）**

```jinja
{# This does NOT work as expected #}
{% set count = 0 %}
{% for i in range(3) %}
  {% set count = count + 1 %}
{% endfor %}
{{ count }}
```

输出（`integer`）：`0`

**使用 namespace（正确）**

```jinja
{# This works correctly with namespace #}
{% set ns = namespace(count=0) %}
{% for i in range(3) %}
  {% set ns.count = ns.count + 1 %}
{% endfor %}
{{ ns.count }}
```

输出（`integer`）：`3`

## 需要了解的内容

- 如果没有命名空间，循环内的 `{% set %}` 不会在循环外保留。这是使用此函数的主要原因。
- 使用点号表示法访问属性（`ns.count`），并使用 `{% set ns.count = ... %}` 更新它们。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 累计多个实体的能耗

在循环内累计多个 传感器 的总量。

```jinja
{% set ns = namespace(total=0) %}
{% for entity in states.sensor
  | selectattr("attributes.device_class", "eq", "energy")
  | list %}
  {% set ns.total = ns.total + entity.state | float(0) %}
{% endfor %}
{{ ns.total | round(1) }} kWh
```

输出（`string`）：`47.3 kWh`

### 找出最热的房间

跟踪最高温度及其所属的房间。

```jinja
{% set ns = namespace(max_temp=-999, room="unknown") %}
{% for sensor in states.sensor
  | selectattr("attributes.device_class", "eq", "temperature")
  | list %}
  {% if sensor.state | float(0) > ns.max_temp %}
    {% set ns.max_temp = sensor.state | float(0) %}
    {% set ns.room = sensor.name %}
  {% endif %}
{% endfor %}
{{ ns.room }}: {{ ns.max_temp }}°C
```

输出（`string`）：`Kitchen: 23.5°C`

### 构建已开启灯具的逗号分隔列表

将已开启的灯具名称收集到一个字符串中。

```jinja
{% set ns = namespace(names=[]) %}
{% for light in states.light | selectattr("state", "eq", "on") | list %}
  {% set ns.names = ns.names + [light.name] %}
{% endfor %}
{{ ns.names | join(", ") }}
```

输出（`string`）：`Living Room, Kitchen, Hallway`

### 统计符合条件的实体数量

使用命名空间计数器统计当前有多少扇门处于打开状态。

```jinja
{% set ns = namespace(open=0) %}
{% for entity in states.binary_sensor
  | selectattr("attributes.device_class", "eq", "door")
  | selectattr("state", "eq", "on")
  | list %}
  {% set ns.open = ns.open + 1 %}
{% endfor %}
{{ ns.open }} door{{ "s" if ns.open != 1 }} open
```

输出（`string`）：`2 doors open`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [生成数字序列：range](/home-assistant/template-functions/range/) - 生成一个数字序列，类似于 Python 的 range()。常用于循环特定次数。




- [立即 if（三元表达式）：iif](/home-assistant/template-functions/iif/) - 在单个表达式中实现基本 if/else 逻辑的简写方式。
