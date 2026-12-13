---
title: 合并动作响应：merge_response
function_name: merge_response
description: 将动作响应字典合并为一个扁平列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: collection
return_type: list
limited: true
since: 2024.1
related_functions:
  - combine
  - to_json
  - from_json
  - flatten
search: false
---

# 合并动作响应：merge_response

`merge_response` 模板函数接收来自多实体动作调用的响应字典，并将其合并为单个扁平列表。当你调用一个面向多个实体的动作时，响应是一个以实体 ID 为键的字典，其中每个值包含该实体的响应数据。`merge_response` 会将这种结构扁平化为单个列表。它会为每个条目添加 `entity_id` 以便参考。对于包含列表的响应（例如日历事件），它还会添加一个 `value_key`，其值为该列表的名称。

当你调用像 `calendar.get_events` 或 `weather.get_forecasts` 这样同时面向多个实体的动作时，这非常有用。如果没有 `merge_response`，你需要手动遍历响应字典并从每个实体中提取条目。这个函数会替你完成这些工作，并生成一个统一的列表，便于排序、筛选和展示。结果中的每个条目都包含一个 `entity_id` 字段，因此你仍然可以分辨它来自哪个实体。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ merge_response(response) }}
```

输出（`list`）：

```text
[
  {
    "start": "2024-03-15",
    "summary": "Meeting",
    "entity_id": "calendar.work",
    "value_key": "events",
  },
  {
    "start": "2024-03-15",
    "summary": "Dentist",
    "entity_id": "calendar.personal",
    "value_key": "events",
  },
]
```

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
merge_response(
    value: dict,
) -> list
```

### 函数参数

可以为该函数提供以下参数。

- **`value`**（`map`，必需）：要合并的动作响应字典。每个键是一个实体 ID，每个值是一个包含该实体响应数据的字典。如果输入本身或任何实体的响应不是字典，则会收到错误 `Response is not a dictionary`。

## 背景知识

- 为每个条目添加一个 `entity_id` 字段，以便在合并后分辨每个响应来自哪个实体。
- 某些响应恰好有一个包含列表的键，例如 `events`。在这种情况下，所有这些列表的条目会被合并为一个列表。每个条目还会获得一个 `value_key` 字段，其值为该键的名称，例如 `events`。
- 其他响应字典也可以使用，例如包含多个键的情况。此时每个实体的响应会成为列表中的一个条目。
- 结果不会排序。如果顺序很重要，请使用 [`sort`](/home-assistant/template-functions/sort/)。
- 空响应会返回空列表（`[]`）。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 合并来自多个日历的日历事件

调用面向多个日历的 `calendar.get_events`，并将所有事件合并为一个已排序的列表。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: calendar.get_events
      target:
        entity_id:
          - calendar.work
          - calendar.personal
      data:
        duration:
          hours: 24
      response_variable: agenda
    - action: notify.mobile
      data:
        message: >
          Today's events:
          {% for event in merge_response(agenda) | sort(attribute="start") %}
          - {{ event.summary }} ({{ event.entity_id.split(".")[1] }})
          {% endfor %}
```

</details>

### 合并天气预报

将来自多个天气实体的预报合并为一个列表以便比较。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: weather.get_forecasts
      target:
        entity_id:
          - weather.home
          - weather.office
      data:
        type: daily
      response_variable: forecasts
    - action: notify.mobile
      data:
        message: >
          {% for item in merge_response(forecasts) %}
          {{ item.entity_id }}: {{ item.temperature }}C
          {% endfor %}
```

</details>

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [合并字典：combine](/home-assistant/template-functions/combine/) - 将多个字典合并为一个。




- [序列化为 JSON：to_json](/home-assistant/template-functions/to_json/) - 将一个值序列化为 JSON 字符串。




- [解析 JSON 字符串：from_json](/home-assistant/template-functions/from_json/) - 将 JSON 字符串解析为 Python 对象。




- [展平嵌套列表：flatten](/home-assistant/template-functions/flatten/) - 将嵌套列表展平为单个扁平列表。
