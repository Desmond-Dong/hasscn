---
title: 对值进行 URL 编码：urlencode
function_name: urlencode
description: 对由值组成的字典进行 URL 编码，以便在 HTTP 请求中使用。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: strings
return_type: string
limited: true
since: 0.117
related_functions:
  - slugify
  - ordinal
search: false
---

# 对值进行 URL 编码：urlencode

`urlencode` 模板函数将键值对组成的字典转换为 URL 编码的查询字符串。这是 Home Assistant 对默认 `urlencode` 过滤器的重写版本，专门设计用于处理字典以构建 HTTP 请求参数。

在自动化和脚本中构建用于 REST 命令、webhook 或 API 调用的 URL 时，这个函数非常有用。例如，您可能需要向外部服务发送带有正确编码参数的数据，或者为 webhook URL 构建查询字符串。该函数会确保值中的特殊字符被正确转义，从而能够正确传输。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ urlencode({"name": "Living Room", "value": "23.5"}) }}
```

输出（`string`）：`name=Living+Room&value=23.5`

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
urlencode(
    value: dict,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`map`，必需）：一个由键值对组成的字典，将被编码为 URL 查询字符串格式。键和值用 `=` 连接，各键值对之间用 `&` 分隔。

## 需要了解的信息

- 值中的空格会被编码为 `+`，而不是 `%20`。大多数服务器两者都接受，但如果您特别需要 `%20`，请在此之后自行替换。
- 仅接受字典。若要编码单个字符串（例如 URL 路径片段），请手动处理，或在合适的情况下使用 [`slugify`](/home-assistant/template-functions/slugify/)。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 构建带参数的 webhook URL

构建一个包含编码查询参数的完整 URL，用于调用外部 webhook。

```jinja
{{
  "https://example.com/webhook?" ~ urlencode({
    "token": "abc123",
    "message": "Front door opened",
    "room": "Living Room"
  })
}}
```

输出（`string`）：`https://example.com/webhook?token=abc123&message=Front+door+opened&room=Living+Room`

### 将传感器数据发送到外部服务

将传感器值编码为查询字符串，以便在 REST 命令中使用。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: rest_command.send_data
      data:
        payload: >
          {{
            urlencode({
              "temperature": states("sensor.temperature"),
              "humidity": states("sensor.humidity"),
              "location": "home"
            })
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



- [转换为 slug 格式：slugify](/home-assistant/template-functions/slugify/) - 将字符串转换为 slug 格式，可指定分隔符字符。




- [将数字转换为序数词：ordinal](/home-assistant/template-functions/ordinal/) - 将数字转换为其序数词字符串表示形式（1st、2nd、3rd 等等）。
