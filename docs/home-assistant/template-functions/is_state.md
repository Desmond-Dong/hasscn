---
title: 测试实体状态：is_state
function_name: is_state
description: 测试实体（entity）是否处于特定状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - test
category: state
return_type: boolean
limited: false
since: 0.7
related_functions:
  - states
  - state_attr
  - is_state_attr
  - has_value
search: false
---

# 测试实体状态：is_state

`is_state` 模板函数用于测试某个 实体 是否处于特定状态。它返回 `true` 或 `false`。这可能是你最常使用的模板函数，也是检查某事物处于什么状态的推荐方式。

每当你需要根据 设备 或 传感器 的当前状态做出决策时，`is_state` 就是正确的方式。报警器是否已布防？有人在家吗？门开着吗？洗衣机还在运行吗？这些都是关于实体状态的"是/否"问题，而 `is_state` 可以回答它们。它也比直接比较状态更安全，因为即使实体尚不存在（例如在 Home Assistant 启动期间），它也不会抛出错误，而是返回 `false`。

:::tip
自动化条件和触发器已经可以通过可视化编辑器检查实体的状态，无需模板。当你需要在模板表达式、通知消息或模板传感器中使用结果时，再使用 `is_state()`。
:::

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ is_state("device_tracker.phone", "home") }}
```

输出（`boolean`）：`true`

**作为测试**

```jinja
{% if "device_tracker.phone" is is_state("home") %}
  Phone is home!
{% endif %}
```

输出（`string`）：`Phone is home!`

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
is_state(
    entity_id: str,
    state: str | list[str],
) -> bool
```

### 函数参数

可以为该函数提供以下参数。

- **`entity_id`**（`string`，必需）：要检查的实体 ID。
- **`state`**（`[string, list]`，必需）：要比较的状态值。可以是单个字符串，也可以是字符串列表，只要与其中任意一个匹配即可。

## 与多个状态进行比较

你可以传入一个状态列表进行比较。如果实体的状态与列表中的任意值匹配，该函数将返回 `true`。

```jinja
{{ is_state("vacuum.roborock", ["cleaning", "returning"]) }}
```

输出（`boolean`）：`true`

## 需要知道的事

- 当实体不存在时返回 `false`（而不是报错），因此在启动期间比字符串比较更安全。
- 要比较的状态始终是字符串。数值状态需要用引号包裹，例如 `is_state("sensor.x", "25")`。
- 传入状态列表时，只要其中任意一个匹配就返回 `true`，相当于 OR 检查。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 在自动化 条件 中使用

仅当报警器处于离家布防状态时，才运行 自动化 的其余部分。

```yaml
condition:
  - condition: template
    value_template: >
      {{ is_state("alarm_control_panel.home", "armed_away") }}
```

### 在通知中与 iif 结合使用

发送一条包含前门当前状态的 通知，使用 [`iif`](/home-assistant/template-functions/iif/) 将状态转换为人类可读的词语。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The front door is
          {{
            iif(is_state("binary_sensor.front_door", "on"),
            "open", "closed")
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



- [获取实体状态：states](/home-assistant/template-functions/states/) - 返回实体的状态值，或让你遍历所有实体状态。




- [获取状态属性：state_attr](/home-assistant/template-functions/state_attr/) - 从实体的状态中返回特定属性的值。




- [测试状态属性：is_state_attr](/home-assistant/template-functions/is_state_attr/) - 测试实体（entity）的特定属性是否具有给定值。




- [检查实体是否有值：has_value](/home-assistant/template-functions/has_value/) - 测试实体是否存在并具有有效状态（不是 unavailable 或 unknown）。
