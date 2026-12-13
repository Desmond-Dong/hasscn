---
title: 序列化为 JSON：to_json
function_name: to_json
description: 将一个值序列化为 JSON 字符串。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: string
limited: true
since: 0.7
related_functions:
  - from_json
  - combine
search: false
---

# 序列化为 JSON：to_json

`to_json` 过滤器将 Python 对象（如字典、列表、字符串或数字）转换为 JSON 格式的字符串。它与 [`from_json`](/home-assistant/template-functions/from_json/) 相反，后者是将 JSON 字符串解析回对象。

当您需要向外部服务发送结构化数据时，这至关重要。许多集成（如 MQTT、REST 和 webhook）都期望接收 JSON 格式的负载。例如，您可以用传感器数据构建一个字典，并将其转换为 JSON 以便通过 MQTT 发布，或者为 REST API 调用格式化负载。可选参数让您可以控制输出格式：`pretty_print` 添加缩进以提高可读性，`sort_keys` 按字母顺序排列键，`ensure_ascii` 转义非 ASCII 字符。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{{ {"temperature": 21.5, "humidity": 45} | to_json }}
```

输出（`string`）：`{"temperature":21.5,"humidity":45}`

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
value | to_json(
    ensure_ascii: bool = False,
    pretty_print: bool = False,
    sort_keys: bool = False,
) -> str
```

### 函数参数

以下参数可以提供给此过滤器。

- **`ensure_ascii`**（`boolean`，可选，默认 `false`）：如果为 `true`，输出中的所有非 ASCII 字符都会被转义。默认为 `false`，即允许 Unicode 字符原样通过。
- **`pretty_print`**（`boolean`，可选，默认 `false`）：如果为 `true`，输出将以缩进格式化以提高可读性。适用于调试或展示结构化数据。
- **`sort_keys`**（`boolean`，可选，默认 `false`）：如果为 `true`，字典键将在输出中按字母顺序排序。

## 格式化缩进的输出

使用 `pretty_print` 以缩进格式化 JSON，使其在日志或仪表盘中更易于阅读。

```jinja
{{
  {"name": "Living Room", "temperature": 21.5}
  | to_json(pretty_print=true)
}}
```

输出（`string`）：

```text
{
  "name": "Living Room",
  "temperature": 21.5
}
```

## 注意事项

- 默认情况下，输出中键和值之间没有空格，这非常适合 MQTT 或 API 负载，但可读性较差。调试时可开启 `pretty_print`。
- 无法进行 JSON 序列化的值（如 datetime 对象）会引发错误。请先将它们转换为字符串或数字。
- 除非设置 `sort_keys=true`，否则字典键将保持其原始顺序。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 通过 MQTT 发布传感器数据

根据传感器数值构建 JSON 负载，并将其发布到 MQTT 主题。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: mqtt.publish
      data:
        topic: "home/sensors/living_room"
        payload: >
          {{
            {
              "temperature": states("sensor.living_room_temperature") | float,
              "humidity": states("sensor.living_room_humidity") | float,
              "timestamp": now() | as_timestamp | int
            } | to_json
          }}
```

</details>

### 向 REST API 发送数据

将字典格式化为 JSON，用于 RESTful 通知或 webhook。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: rest_command.send_data
      data:
        payload: >
          {{
            {
              "event": "door_opened",
              "entity": "binary_sensor.front_door",
              "state": states("binary_sensor.front_door")
            } | to_json
          }}
```

</details>

### 排序键以获得一致的输出

当您需要确定性的输出时，请使用 `sort_keys`，例如在比较 JSON 字符串时。

```jinja
{{ {"z": 1, "a": 2, "m": 3} | to_json(sort_keys=true) }}
```

输出（`string`）：`{"a":2,"m":3,"z":1}`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::







## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [解析 JSON 字符串：from_json](/home-assistant/template-functions/from_json/) - 将 JSON 字符串解析为 Python 对象。




- [合并字典：combine](/home-assistant/template-functions/combine/) - 将多个字典合并为一个。
