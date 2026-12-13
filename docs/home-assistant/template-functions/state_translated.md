---
title: 获取翻译后的状态：state_translated
function_name: state_translated
description: 以您配置的语言返回实体的翻译后状态值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: state
return_type: string
limited: false
since: 2023.9
related_functions:
  - states
  - state_attr_translated
  - is_state
search: false
---

# 获取翻译后的状态：state_translated

`state_translated` 模板函数返回 实体 的状态，并翻译为 Home Assistant 中配置的语言。[`states`](/home-assistant/template-functions/states/) 返回原始状态值，而此函数返回界面中显示的本地化版本。原始状态是内部值，例如 `on`、`off` 或 `heat`。

当您希望在 通知 或仪表盘文本中包含实体状态，并使其与您配置的语言一致时，此函数非常有用。例如，如果您的 Home Assistant 设置为德语，`state_translated("climate.living_room")` 可能会返回 _"Heizen"_ 而不是 `heat`。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ state_translated("climate.living_room") }}
```

输出（`string`）：`Heat`

**作为过滤器**

```jinja
{{ "climate.living_room" | state_translated }}
```

输出（`string`）：`Heat`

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
state_translated(
    entity_id: str,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

- **`entity_id`**（`string`，必需）：要获取翻译后状态的实体 ID。以您配置的语言返回状态。如果实体不存在，则返回 `unknown`。

## 背景知识

- 返回的文本取决于 Home Assistant 中配置的语言，因此将结果与固定的英文单词（如 `"Heat"`）进行比较，在语言更改后将无法匹配。请使用 [`states`](/home-assistant/template-functions/states/) 进行比较，并将 `state_translated` 保留用于显示。
- 语言来自 **设置** > **系统** > **常规**。用户配置文件中的语言不会产生影响。
- Home Assistant 首先查找来自实体所属集成的翻译。接着，它会尝试设备类别的翻译，然后是域的默认翻译。
- 如果您的语言没有翻译，则使用英文文本。如果完全不存在翻译，您将获得原始状态值。
- 状态 `unknown` 和 `unavailable` 会原样返回。它们永远不会被翻译。
- 如果实体不存在，结果为 `unknown`。格式错误的实体 ID 会导致错误。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 在通知中使用

以您配置的语言发送包含温控器状态的通知。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The living room climate is
          {{ state_translated("climate.living_room") }}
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




- [获取翻译后的属性值：state_attr_translated](/home-assistant/template-functions/state_attr_translated/) - 返回实体（entity）状态中特定属性的翻译后的值。




- [测试实体状态：is_state](/home-assistant/template-functions/is_state/) - 测试实体（entity）是否处于特定状态。
