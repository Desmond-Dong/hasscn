---
title: 选择随机值：random
function_name: random
description: 从列表中随机选择一个值。每次模板求值时都会返回不同的值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: functional
return_type: any
limited: true
since: 0.7
related_functions:
  - shuffle
search: false
---

# 选择随机值：random

`random` 过滤器从列表中随机选择一个项目。这是 Home Assistant 对内置 `random` 过滤器的重写，有一个重要区别：它会在每次模板求值时生成一个新的随机值，而不是缓存结果。

当你想为 自动化 增加变化时，这非常有用。例如，你可能想为灯光随机选择一种颜色、为 通知 随机选择一条问候语，或者为媒体播放器随机选择一个播放列表。由于该值在每次求值时都会变化，因此每次模板运行时都会得到真正不同的结果。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ ["red", "green", "blue"] | random }}
```

输出（`string`）：`green`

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
random(
    values: list,
) -> Any
```

### 函数参数

可以为该函数提供以下参数。

- **`values`**（`list`，必需）：用于随机选择的值列表。必须至少包含一个项目。

## 上下文相关的求值

与许多其他模板函数不同，`random` 是上下文相关的。这意味着结果不会在多次求值之间缓存。每次渲染模板时，都会进行一次新的随机选择。

**随机问候时段**

```jinja
{{ ["morning", "afternoon", "evening"] | random }}
```

输出（`string`）：`afternoon`

## 需要了解的信息

- 每次渲染模板时都会选取一个新的随机值，因此使用 `random` 的模板实体会经常重新求值并发生变化。
- 在单个模板中调用两次 `random` 会返回两个独立的选取结果，如果你期望得到相同的值，这可能会让你感到意外。
- 空列表会引发错误。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 随机灯光颜色

从预定义列表中为灯光随机选择一种颜色。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: light.turn_on
      target:
        entity_id: light.living_room
      data:
        color_name: >
          {{ ["red", "blue", "green", "purple", "orange"] | random }}
```

</details>

### 随机通知消息

每次自动化触发时发送不同的激励消息。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          {{
            [
              "Have a great day!",
              "Remember to stay hydrated!",
              "You're doing awesome!",
              "Time to stretch!"
            ] | random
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



- [随机打乱列表：shuffle](/home-assistant/template-functions/shuffle/) - 随机打乱列表中的项目顺序。
