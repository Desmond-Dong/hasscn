---
title: 序列化为 JSON：tojson
function_name: tojson
description: 将值序列化为 JSON 格式的字符串。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: type
return_type: string
limited: true
since: 0.7
related_functions:
  - to_json
  - from_json
search: false
---

# 序列化为 JSON：tojson

`tojson` 过滤器将值（如字典、列表、字符串或数字）转换为 JSON 格式的字符串。这是 Jinja 的标准 `tojson` 过滤器。它接受一个可选的 `indent` 参数，用于以缩进方式美化输出。

当您需要为外部服务生成 JSON 输出或进行调试时，此过滤器非常有用。如果您需要对输出进行更多控制，请改用 [`to_json`](/home-assistant/template-functions/to_json/) 过滤器。它提供了额外的选项，例如保留特殊字符原样不变。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ {"temperature": 21.5, "unit": "C"} | tojson }}
```

输出（`string`）：`{"temperature": 21.5, "unit": "C"}`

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
value | tojson(
    indent: int | None = None,
) -> str
```

### 函数参数

以下参数可以提供给此过滤器。

- **`indent`**（`integer`，可选，默认 `none`）：美化输出时用于缩进的空格数。设置为 `none`（默认值）时，输出为紧凑格式，没有额外的空白。

## 美化输出

使用 `indent` 参数以缩进方式格式化 JSON，提高可读性。

**使用 2 空格缩进进行美化输出**

```jinja
{{ {"name": "Living Room", "temperature": 21.5} | tojson(indent=2) }}
```

输出（`string`）：

```text
{
  "name": "Living Room",
  "temperature": 21.5
}
```

## 注意事项

- 默认输出中每个逗号和冒号后都有一个空格，这与 [`to_json`](/home-assistant/template-functions/to_json/) 不同，后者生成紧凑的字符串。
- 字典的键总是按字母顺序排序。
- 某些字符会被转义：`<`、`>`、`&` 和 `'` 会变成 `\u003c`、`\u003e`、`\u0026` 和 `\u0027`。这使得输出可以安全地放置在 HTML 文本、`<script>` 元素或使用单引号的 HTML 属性中。双引号不会被转义，因此不要将输出放置在使用双引号的属性中。
- ASCII 范围之外的字符也会被转义。例如，`°C` 会变成 `\u00b0C`。要保留这些字符原样不变，请使用 [`to_json`](/home-assistant/template-functions/to_json/)。
- 日期和时间值以及状态对象无法被转换，否则会导致错误。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 通过 MQTT 发送 JSON 载荷

从传感器的值构建一个字典，并将其序列化以用于 MQTT 发布动作。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: mqtt.publish
      data:
        topic: "home/sensors"
        payload: >
          {{
            {
              "temperature": states("sensor.temperature") | float,
              "humidity": states("sensor.humidity") | float
            } | tojson
          }}
```

</details>

### 序列化列表

将值列表转换为 JSON 数组字符串。

```jinja
{{ ["on", "off", "on"] | tojson }}
```

输出（`string`）：`["on", "off", "on"]`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [序列化为 JSON：to_json](/home-assistant/template-functions/to_json/) - 将一个值序列化为 JSON 字符串。




- [解析 JSON 字符串：from_json](/home-assistant/template-functions/from_json/) - 将 JSON 字符串解析为 Python 对象。
