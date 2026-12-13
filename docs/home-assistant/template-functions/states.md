---
title: 获取实体状态：states
function_name: states
description: 返回实体的状态值，或让你遍历所有实体状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: state
return_type: string
limited: false
since: 0.7
related_functions:
  - is_state
  - state_attr
  - has_value
  - expand
search: false
---

# 获取实体状态：states

`states` 模板函数以文本值的形式返回某个实体的当前状态。例如，灯可能返回 `on` 或 `off`，温度传感器可能返回 `21.5`，人可能返回 `home` 或 `away`。

这是 Home Assistant 中最基础的模板函数。每当你想读取传感器的显示值、检查某个设备是否开启，或在通知或计算中使用某个值时，都会用到 `states()`。它也是一种安全的读取状态的方式。如果实体不存在，它会返回 `unknown` 而不会引发错误。

:::tip
对于仪表盘，[Tile 卡片](/home-assistant/dashboards/tile/)无需任何模板即可显示实体的状态。当你需要在自动化、通知消息或其他模板中使用该值时，再使用 `states()`。
:::

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ states("sensor.living_room_temperature") }}
```

输出（`string`）：`21.5`

**作为过滤器**

```jinja
{{ "sensor.living_room_temperature" | states }}
```

输出（`string`）：`21.5`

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
states(
    entity_id: str,
    rounded: bool = False,
    with_unit: bool = False,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

- **`entity_id`**（`string`，必需）：要获取状态的实体 ID。以字符串形式返回状态，如果实体不存在或 ID 格式错误，则返回 `unknown`。
- **`rounded`**（`boolean`，可选，默认 `false`）：当为 `true` 时，传感器实体的状态会四舍五入到其显示精度，即 UI 中显示的相同舍入方式。你可以在传感器的设置中设置显示精度，或由集成建议一个。其他实体的状态保持不变。省略时，跟随 `with_unit`。
- **`with_unit`**（`boolean`，可选，默认 `false`）：当为 `true` 时，在状态后添加一个空格和实体的测量单位，例如 `21.5 °C`。除非显式设置了 `rounded`，否则隐含 `rounded`。

## 遍历状态

你也可以不带参数使用 `states` 来遍历所有实体，或使用 `states.domain` 来遍历特定域的实体。

```jinja
{% for state in states.sensor %}
  {{ state.entity_id }}: {{ state.state }}
{% endfor %}
```

:::tip
不确定实体处于什么状态？前往 [![Open **Settings** > **Tools** > **States** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_states.svg)](https://my.home-assistant.io/redirect/tools_states/) 查看系统中每个实体的当前状态和所有属性。
:::

## 重要：状态始终是字符串

`states()` 返回的值始终是文本字符串，即使是数值型传感器也是如此。如果你需要用它进行数学运算，请先使用 `| float` 或 `| int` 进行转换。

```jinja
{{ states("sensor.living_room_temperature") | float(0) + 1 }}
```

输出（`float`）：`22.5`

## 需要知道的事项

- 当实体不存在时，返回文本 `unknown`，而不是 `None`，也不会报错。
- 结果始终是字符串，即使是数值型传感器。在进行数学运算前，请使用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 进行转换。
- 对不存在的实体使用 `states.sensor.name.state`（点号表示法）会得到空值并记录一条警告。错误可能发生在下一步，例如当你使用 `| float` 转换空值时。而使用 `states("sensor.name")`，你会得到 `unknown`。
- 在启动期间，或当实体不可用时，状态为 `unknown` 或 `unavailable`。在没有默认值的情况下使用 `| float` 转换该文本会导致错误。请添加默认值，例如 `| float(0)`，或先使用 [`has_value`](/home-assistant/template-functions/has_value/) 检查实体。
- 当你遍历状态时，实体的顺序是不确定的。它们不会被排序。
- 在没有触发器的模板实体中，遍历状态的更新频率较低。遍历所有状态（`states`）最多每分钟更新一次。遍历单个域（如 `states.light`）最多每秒更新一次。对模板中直接提到的实体的更改仍会立即更新它。详情请参阅[更新速率限制](/home-assistant/integrations/template/#rate-limiting-updates)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 在通知中使用传感器值

在通知消息中包含当前温度读数。使用 `with_unit=true` 自动附加实体的测量单位，这样输出将使用传感器报告的任何单位（°C、°F、K），而无需硬编码。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The temperature is {{ states("sensor.outside_temperature", with_unit=true) }}
```

</details>

### 在执行操作前检查数值

读取传感器值，将其转换为数字，并在条件中使用它。

```jinja
{{ states("sensor.humidity") | float(0) > 70 }}
```

输出（`boolean`）：`true`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [测试实体状态：is_state](/home-assistant/template-functions/is_state/) - 测试实体（entity）是否处于特定状态。




- [获取状态属性：state_attr](/home-assistant/template-functions/state_attr/) - 从实体的状态中返回特定属性的值。




- [检查实体是否有值：has_value](/home-assistant/template-functions/has_value/) - 测试实体是否存在并具有有效状态（不是 unavailable 或 unknown）。




- [将组展开为实体：expand](/home-assistant/template-functions/expand/) - 将组和地理位置区域展开为单个实体状态对象的列表。
