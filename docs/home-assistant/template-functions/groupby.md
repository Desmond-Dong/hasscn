---
title: 按属性对项目分组：groupby
function_name: groupby
description: 按共同属性对项目列表进行分组，生成 (grouper, list) 对的列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
available_as:
  - filter
category: collection
return_type: list
limited: true
since: 0.7
related_functions:
  - sort
  - selectattr
  - map
  - unique
search: false
---

# 按属性对项目分组：groupby

`groupby` 过滤器按共同属性对列表中的项目进行分组，生成 `(grouper, list)` 对的列表，其中 `grouper` 是属性值，`list` 包含所有共享该值的项目。

当你想按共享属性组织 实体 时，这非常有用。例如，你可以按区域对灯进行分组、按状态对传感器进行分组，或按制造商对设备进行分组。其结果让你可以遍历每个组，并将组内的项目一起显示或处理。它与 [`expand`](/home-assistant/template-functions/expand/) 配合使用效果尤佳，可以将大量实体组织成有意义的类别。

## 用法

以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。

**作为过滤器**

```jinja
{% for state, entities in expand("light.home_lights") | groupby("state") %}
  {{ state }}: {{ entities | map(attribute="entity_id") | join(", ") }}
{% endfor %}
```

输出（`string`）：

```text
off: light.bedroom, light.garage
on: light.kitchen, light.living_room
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
groupby(
    value: list,
    attribute: str,
    default: Any = None,
    case_sensitive: bool = False,
) -> list[tuple]
```

### 函数参数

以下参数可以提供给此过滤器。

- **`value`**（`list`，必需）：要分组的项目列表。
- **`attribute`**（`string`，必需）：用于分组的属性。支持使用点号表示法访问嵌套属性（例如 `attributes.device_class`）。
- **`default`**（`any`，可选）：对于没有该属性的项目所使用的分组值。如果未提供，没有该属性的项目会导致错误。
- **`case_sensitive`**（`boolean`，可选，默认 `false`）：仅大小写不同的值（例如 `On` 和 `on`）是否分到不同的组。默认情况下，它们分到同一个组。

## 使用点号属性进行分组

使用点号表示法按嵌套属性进行分组。

**按设备类型对传感器进行分组**

```jinja
{% for device_class, entities in expand("sensor.home_sensors")
  | groupby("attributes.device_class") %}
  {{ device_class }}: {{ entities | length }} sensors
{% endfor %}
```

输出（`string`）：

```text
humidity: 3 sensors
temperature: 5 sensors
```

## 缺失属性的默认值

使用 `default` 参数来包含缺少分组属性的项目。没有设备类型的传感器没有 `device_class` 属性，因此它们会进入 `none` 组。

```jinja
{% for device_class, sensors in expand("sensor.home_sensors")
  | groupby("attributes.device_class", default="none") %}
  {{ device_class }}: {{ sensors | map(attribute="entity_id") | join(", ") }}
{% endfor %}
```

输出（`string`）：

```text
humidity: sensor.bathroom_humidity
none: sensor.last_notification
temperature: sensor.kitchen_temperature, sensor.living_room_temperature
```

## 值得了解的信息

- 你不需要先对项目进行排序。该过滤器会按分组属性对它们进行排序，因此各组会按该顺序输出。
- 如果某个项目没有该属性，而你没有设置 `default`，模板将因错误而失败。
- 默认情况下，分组不区分大小写。`On` 和 `on` 会进入同一个组，并且该组以其中第一个项目的值命名。若要将它们分开，请设置 `case_sensitive=true`。
- 返回一个 `(grouper, items)` 元组的列表，你可以在 `for` 循环中解包它。

## 自己动手试试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)，将示例粘贴到**模板编辑器**中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。

## 更多示例

在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。

### 按状态对实体进行分组

按当前状态值对组中的所有实体进行分组。

```jinja
{% for state, entities in expand("light.home_lights") | groupby("state") %}
  {{ state | upper }}: {{ entities | map(attribute="name") | join(", ") }}
{% endfor %}
```

输出（`string`）：

```text
OFF: Bedroom light, Garage light
ON: Kitchen light, Living room light
```

### 统计每个组中的实体数量

显示每个组中有多少实体的摘要。

```jinja
{% for state, entities in expand("light.home_lights") | groupby("state") %}
  {{ entities | length }} light(s) are {{ state }}
{% endfor %}
```

输出（`string`）：

```text
2 light(s) are off
2 light(s) are on
```

### 按单位对传感器进行分组并计算平均值

按测量单位对温度传感器进行分组，并计算每个单位的平均值。如果你的部分传感器以 °C 报告而其他传感器以 °F 报告，这会非常有用。

```jinja
{% for unit, sensors in expand("sensor.temperature_sensors")
  | groupby("attributes.unit_of_measurement") %}
  {{ unit }}: {{ sensors | map(attribute="state") | map("float")
     | average | round(1) }}
{% endfor %}
```

输出（`string`）：

```text
°C: 21.1
°F: 70.3
```

## 仍然遇到问题？

Home Assistant 社区乐于快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你的模板和预期结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。
:::













## 相关模板函数

这些函数与此函数搭配使用效果良好：



- [排序列表：sort](/home-assistant/template-functions/sort/) - 对列表中的项目进行排序，支持基于属性的排序和反向排序。




- [按属性筛选条目的测试：selectattr](/home-assistant/template-functions/selectattr/) - 筛选列表，仅保留指定属性通过测试的条目。




- [转换列表项：map](/home-assistant/template-functions/map/) - 对列表中的每个项目应用过滤器，或从每个项目中提取属性。




- [移除重复值：unique](/home-assistant/template-functions/unique/) - 从列表中移除重复值，仅保留唯一项。
