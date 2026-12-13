---
title: 获取所有修复问题：issues
function_name: issues
description: 返回 Home Assistant 中所有当前的修复问题，包括已忽略的问题。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
category: repairs
return_type: dict
limited: true
requires_hass: true
since: 2024.6
related_functions:
  - issue
search: false
---

# 获取所有修复问题：issues

`issues` 模板函数返回 Home Assistant 中所有当前的修复问题。修复问题是 Home Assistant 检测到并标记为需要你注意的问题，例如已弃用的集成、配置错误或需要手动干预的设备。结果是一个字典，其中每个键都是一个 `(domain, issue_id)` 元组，每个值都是包含该问题详细信息的字典。

这对于构建用于监控 Home Assistant 安装健康状况的仪表盘卡片或 自动化 很有用。例如，你可能想在仪表盘上显示修复问题的数量，在新问题出现时发送 通知，或创建一个模板传感器来跟踪是否有任何修复问题在等待你处理。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ issues() | length }}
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
issues() -> dict[tuple[str, str], dict[str, Any]]
```

### 函数参数

此函数不接受任何参数。它会返回所有当前的修复问题。

## 了解修复问题

修复问题由 集成 在检测到需要你注意的问题时创建。此函数返回你在 [![Open **Settings** > **System** > **Repairs** in your Home Assistant instance.](https://my.home-assistant.io/badges/repairs.svg)](https://my.home-assistant.io/redirect/repairs/) 中看到的相同问题，包括你已忽略的问题。每个问题都包含以下键：

- `domain`：创建该问题的集成。
- `issue_id`：该问题在所属域内的唯一标识符。
- `created`：问题首次出现的时间，为 ISO 8601 时间戳字符串。
- `dismissed_version`：你忽略该问题时所处的 Home Assistant 版本；如果你尚未忽略它，则为 `None`。
- `config_entry_id`：提出该问题的集成条目的 ID；如果该问题未关联到条目，则为 `None`。
- `is_persistent`：Home Assistant 是否会在重启后保留该问题。

大多数问题不是持久性的。只有持久性问题（其中 `is_persistent` 为 `true`）还包含诸如 `severity`、`translation_key`、`translation_placeholders`、`learn_more_url` 和 `breaks_in_ha_version` 之类的详细信息。当 `severity` 存在时，其值为 `critical`、`error` 或 `warning`。Repairs 页面会为每个问题显示严重级别，但模板只能获取持久性问题的 `severity`。

**列出所有问题**

```jinja
{% for issue in issues().values() %}
  {{ issue.domain }}: {{ issue.issue_id }}
{% endfor %}
```

输出（`string`）：

```text
backup: automatic_backup_failed
zwave_js: invalid_server_version
```

## 注意事项

- 返回一个以 `(domain, issue_id)` 元组为键的字典，而不是普通列表。
- 你已忽略的问题也会包含在内。已忽略的问题具有 `dismissed_version`，因此如果你只关心尚未忽略的问题，请按该键进行过滤。
- 来自你已禁用的集成条目的问题不会包含在内。
- 诸如 `severity` 之类的详细信息仅适用于持久性问题，因此按 `severity` 过滤会跳过大多数问题。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 统计所有问题

在仪表盘上显示修复问题的总数，包括你已忽略的问题。

```jinja
{% set all_issues = issues() %}
{{ all_issues | length }} repair issue{{ "s" if all_issues | length != 1 }}
```

输出（`string`）：`3 repair issues`

### 跳过已忽略的问题

仅统计你尚未忽略的问题。

**跳过已忽略的问题**

```jinja
{% set open_issues = issues().values()
  | rejectattr("dismissed_version") | list %}
{% if open_issues | length > 0 %}
  {{ open_issues | length }} open issue{{ "s" if open_issues | length != 1 }}
{% else %}
  All clear
{% endif %}
```

输出（`string`）：`2 open issues`

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::




## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取特定的修复问题：issue](/home-assistant/template-functions/issue/) - 按集成域和问题 ID 返回特定修复问题；如果不存在，则返回 None。
