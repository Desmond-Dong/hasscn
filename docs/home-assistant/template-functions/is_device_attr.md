---
title: 测试设备属性：is_device_attr
function_name: is_device_attr
description: 测试设备的特定属性是否具有给定的值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - function
  - test
category: device
return_type: boolean
limited: false
since: 2021.11
related_functions:
  - device_attr
  - device_id
  - device_name
  - device_entities
search: false
---

# 测试设备属性：is_device_attr

`is_device_attr` 模板函数用于检查 设备 的特定属性是否与给定的值匹配。它返回 `true` 或 `false`。这是设备层面的 [`is_state_attr`](/home-assistant/template-functions/is_state_attr/) 等价函数，使用的是设备注册表而不是实体状态。

当你希望根据设备属性在 自动化 或 模板 中做出决策时，这个函数非常有用。例如，你可以检查某个设备是否由特定制造商生产、运行的是否是某个特定的固件版本，或者是否属于某个特定型号。你可以用它根据硬件厂商应用不同的逻辑，或者在设备更新后其软件版本与预期值不匹配时触发警报。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为函数**

```jinja
{{ is_device_attr("a1b2c3d4e5f6a1b2c3d4e5f6", "manufacturer", "Philips") }}
```

输出（`boolean`）：`true`

**作为测试**

```jinja
{% if "a1b2c3d4e5f6a1b2c3d4e5f6" is is_device_attr("manufacturer", "Philips") %}
  This is a Philips device!
{% endif %}
```

输出（`string`）：`This is a Philips device!`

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
is_device_attr(
    device_or_entity_id: str,
    attr_name: str,
    attr_value: Any,
) -> bool
```

### 函数参数

可以向此函数提供以下参数。

- **`device_or_entity_id`**（`string`，必需）：要检查的设备 ID 或实体 ID。使用实体 ID 时，函数会先解析该实体所属的设备。
- **`attr_name`**（`string`，必需）：要测试的设备属性名称。常见属性包括 `manufacturer`、`model`、`sw_version`、`hw_version` 和 `serial_number`。
- **`attr_value`**（`any`，必需）：要与该属性进行比较的值。

## 须知

- 当设备或属性不存在时，返回 `false`（而不是错误）。
- 设备 ID 或实体 ID 必须是文本。如果它是 `None`，模板将失败并报错 **Must provide a device or entity ID**。
- 字符串比较区分大小写。`is_device_attr(id, "manufacturer", "philips")` 不会匹配 `"Philips"`。
- 接受设备 ID 或实体 ID。使用实体 ID 时，会先解析出设备。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 检查设备是否为特定型号

验证设备是否与预期型号匹配，例如在自动化中应用针对特定型号的逻辑。

```jinja
{{ is_device_attr("light.living_room", "model", "LCA001") }}
```

输出（`boolean`）：`true`

### 在自动化条件中使用

仅当设备来自特定制造商时，才运行 自动化 的其余部分。

```yaml
condition:
  - condition: template
    value_template: >
      {{ is_device_attr("sensor.front_door", "manufacturer", "Aqara") }}
```

### 检查某个区域内各设备的固件版本

结合 [`area_devices`](/home-assistant/template-functions/area_devices/) 找出某个区域内运行特定固件版本的设备。

```jinja
{% for dev_id in area_devices("Living Room") %}
  {% if is_device_attr(dev_id, "sw_version", "1.104.2") %}
    {{ device_name(dev_id) }}
  {% endif %}
{% endfor %}
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [获取设备属性：device_attr](/home-assistant/template-functions/device_attr/) - 返回设备中特定属性的值。




- [获取设备 ID：device_id](/home-assistant/template-functions/device_id/) - 返回给定实体 ID 或设备名称对应的设备 ID。




- [获取设备名称：device_name](/home-assistant/template-functions/device_name/) - 根据设备 ID 或实体 ID 返回设备名称。




- [获取设备的实体：device_entities](/home-assistant/template-functions/device_entities/) - 返回与给定设备关联的实体 ID 列表。
