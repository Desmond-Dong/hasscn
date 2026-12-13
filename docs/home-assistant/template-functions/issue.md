---
title: 获取特定的修复问题：issue
function_name: issue
description: 按集成域和问题 ID 返回特定修复问题；如果不存在，则返回 None。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - filter
category: repairs
return_type: dict | None
limited: true
requires_hass: true
since: 2024.6
related_functions:
  - issues
search: false
---

# 获取特定的修复问题：issue

`issue` 模板函数按集成域和问题 ID 查找特定修复问题。修复问题是 Home Assistant 检测到并标记出来供你注意的问题。如果该问题存在，此函数会以字典形式返回该问题；如果未找到此类问题，则返回 `None`。

当你想要检查某个特定的已知问题当前是否存在时，这会很有用。例如，你可能想监控某个特定集成是否存在配置问题、在仪表盘上显示某个特定修复的状态，或仅当某个特定问题存在时才触发 自动化。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ issue("backup", "automatic_backup_failed") }}
```

输出（`dict`）：`{'domain': 'backup', 'issue_id': 'automatic_backup_failed', 'dismissed_version': None, ...}`

**作为过滤器**

```jinja
{{ "backup" | issue("automatic_backup_failed") }}
```

输出（`dict`）：`{'domain': 'backup', 'issue_id': 'automatic_backup_failed', 'dismissed_version': None, ...}`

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
issue(
    domain: str,
    issue_id: str,
) -> dict[str, Any] | None
```

### 函数参数

可以向此函数提供以下参数。

- **`domain`**（`string`，必需）：创建该问题的集成域（例如 `hue`、`zwave_js` 或 `mqtt`）。
- **`issue_id`**（`string`，必需）：该域中特定问题的唯一标识符。

## 问题详情

每个返回的问题都包含以下键：

- `domain`：创建该问题的集成。
- `issue_id`：该问题在其域中的唯一标识符。
- `created`：问题首次出现的时间，采用 ISO 8601 时间戳字符串。
- `dismissed_version`：你忽略该问题时所处的 Home Assistant 版本；如果尚未忽略，则为 `None`。
- `config_entry_id`：提出该问题的集成条目 ID；如果该问题未关联条目，则为 `None`。
- `is_persistent`：Home Assistant 是否在重启后保留该问题。

大多数问题不是持久性的。只有持久性问题（`is_persistent` 为 `true`）才会额外包含 `severity`、`translation_key`、`translation_placeholders`、`learn_more_url` 和 `breaks_in_ha_version` 等详细信息。当存在 `severity` 时，其值为 `critical`、`error` 或 `warning`。[![Open **Settings** > **System** > **Repairs** in your Home Assistant instance.](https://my.home-assistant.io/badges/repairs.svg)](https://my.home-assistant.io/redirect/repairs/) 会为每个问题显示严重性，但模板仅对持久性问题提供 `severity`。

## 检查问题是否存在

由于未找到问题时该函数返回 `None`，因此可以直接在条件中使用它。

**检查特定问题**

```jinja
{% if issue("backup", "automatic_backup_failed") %}
  Backup issue found
{% else %}
  No backup issue
{% endif %}
```

输出（`string`）：`Backup issue found`

## 注意事项

- 当问题不存在时返回 `None`，因此像 `if issue(...)` 这样的检查可直接生效。
- 你忽略的问题也会返回。被忽略的问题会有 `dismissed_version`，因此如果你只关心尚未忽略的问题，请检查该键。
- 你已禁用的集成条目中的问题也会返回，即使 [`issues`](/home-assistant/template-functions/issues/) 会将它们排除在外。
- 重启后，该函数可能返回重启前存在、但集成尚未再次上报的问题。
- 诸如 `severity` 之类的详细信息仅适用于持久性问题。使用某个键之前，请先检查它是否存在。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 显示问题是否被忽略

查找特定问题并显示你是否忽略了它。

```jinja
{% set backup_issue = issue("backup", "automatic_backup_failed") %}
{% if not backup_issue %}
  No issue found
{% elif backup_issue.dismissed_version %}
  Backup issue ignored in {{ backup_issue.dismissed_version }}
{% else %}
  Backup issue is open
{% endif %}
```

输出（`string`）：`Backup issue is open`

### 基于问题发送条件通知

仅当特定修复问题存在且你尚未忽略它时，才发送通知。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  actions:
    - condition: template
      value_template: >
        {% set zwave_issue = issue("zwave_js", "invalid_server_version") %}
        {{ zwave_issue is not none and not zwave_issue.dismissed_version }}
    - action: notify.mobile
      data:
        message: "Z-Wave server version isn't supported. Check repairs."
```

</details>

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::




## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取所有修复问题：issues](/home-assistant/template-functions/issues/) - 返回 Home Assistant 中所有当前的修复问题，包括已忽略的问题。
