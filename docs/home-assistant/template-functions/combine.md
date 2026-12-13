---
title: 合并字典：combine
function_name: combine
description: 将多个字典合并为一个。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: collection
return_type: dict
limited: true
since: 2022.10
related_functions:
  - to_json
  - from_json
  - merge_response
search: false
---

# 合并字典：combine

`combine` 模板函数将多个字典合并为一个字典。当同一个键出现在多个字典中时，最后一个字典中的值会生效。这样，你就可以通过组合较小的片段来构建复杂的数据结构。

当你需要将来自多个来源的数据汇总到一个字典中时，这很有用。例如，你可能想将默认设置与覆盖值组合起来，将多个 实体 的属性合并到一个负载中，或从多个部分构建通知数据字典。可选的 `recursive` 参数可启用深度合并，此时会合并嵌套字典，而不是替换它们，这在处理深层结构化数据时很有帮助。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ combine({"a": 1}, {"b": 2}, {"c": 3}) }}
```

输出（`dict`）：`{'a': 1, 'b': 2, 'c': 3}`

**作为过滤器**

```jinja
{{ {"a": 1} | combine({"b": 2}) }}
```

输出（`dict`）：`{'a': 1, 'b': 2}`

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
combine(
    *args: dict,
    recursive: bool = False,
) -> dict
```

### 函数参数

可以为此函数提供以下参数。

- **`args`**（`map`，必需）：One or more dictionaries to merge. When keys overlap, later dictionaries take precedence.
- **`recursive`**（`boolean`，可选，默认 `false`）：If `true`, nested dictionaries are merged recursively instead of being replaced. Defaults to `false`.

## 键重叠行为

当同一个键出现在多个字典中时，最后一个字典中的值会生效。

```jinja
{{ combine({"color": "red", "size": "large"}, {"color": "blue"}) }}
```

输出（`dict`）：`{'color': 'blue', 'size': 'large'}`

## 递归合并

使用 `recursive=true` 时，嵌套字典会合并在一起，而不是一个替换另一个。

```jinja
{{
  combine(
    {"settings": {"brightness": 100, "color": "warm"}},
    {"settings": {"color": "cool", "mode": "auto"}},
    recursive=true
  )
}}
```

输出（`dict`）：`{'settings': {'brightness': 100, 'color': 'cool', 'mode': 'auto'}}`

## 须知

- 当同一个键出现在多个字典中时，较后字典中的值会生效。
- 如果不使用 `recursive=true`，嵌套字典会被直接替换，而不是合并。
- 原始字典不会被修改；会返回一个新字典。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 构建通知负载

将默认通知设置与动态内容组合起来。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action:
    - action: notify.mobile
      data: >
        {{
          combine(
            {"title": "Home Assistant", "priority": "normal"},
            {"message": "Front door is " ~ states("binary_sensor.front_door")}
          )
        }}
```

</details>

### 将设置与覆盖值合并

从默认设置开始，并覆盖特定值。

```jinja
{% set defaults = {"mode": "auto", "brightness": 128, "color_temp": 300} %}
{% set overrides = {"brightness": 255} %}
{{ combine(defaults, overrides) }}
```

输出（`dict`）：`{'mode': 'auto', 'brightness': 255, 'color_temp': 300}`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::










## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [序列化为 JSON：to_json](/home-assistant/template-functions/to_json/) - 将一个值序列化为 JSON 字符串。




- [解析 JSON 字符串：from_json](/home-assistant/template-functions/from_json/) - 将 JSON 字符串解析为 Python 对象。




- [合并动作响应：merge_response](/home-assistant/template-functions/merge_response/) - 将动作响应字典合并为一个扁平列表。
