---
title: 获取预警
action: geosphere_austria_warnings.get_warnings
domain: geosphere_austria_warnings
response: required
description: 获取 GeoSphere Austria Warnings 位置的当前生效和提前发布的天气预警。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取预警

使用此动作获取您的某个 GeoSphere Austria Warnings 位置的所有天气预警的完整详情。它既返回当前生效的预警，也返回稍后开始的提前预警。

预警传感器显示预警级别以及某一条所选预警的少量详情。此动作则为您提供每一条预警，包括预警文本、预期影响以及 GeoSphere Austria 的建议。例如，您可以使用结果发送一条通知，说明会发生什么以及该怎么做。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取预警：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **GeoSphere Austria Warnings: Get warnings**。
6. 在 **Location** 下，选择要获取预警的位置。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `warnings`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。

### 用户界面中的选项

- **`Location`**（必需）：要获取预警的 GeoSphere Austria Warnings 位置。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `geosphere_austria_warnings.get_warnings`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: geosphere_austria_warnings.get_warnings
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
  response_variable: warnings
```

</details>

这会将所选位置的预警存储在 `warnings` 中。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要获取预警的 GeoSphere Austria Warnings 位置的 ID。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含两个列表：

- `active_warnings`：已经开始的预警。
- `advance_warnings`：GeoSphere Austria 已发布但稍后开始的预警。

没有预警的列表为空。每一项涵盖预警的一个时间段。GeoSphere Austria 可能会将一条预警拆分为多个时间段，例如当它持续数天或其级别随时间变化时。这样的预警会为每个时间段出现一次，具有相同的 `warning_id` 和不同的 `course_id`。

两个列表的排序方式与预警传感器相同：您可以立即采取行动的预警排在前面。高温和低温预警的严重程度比风暴、降雨、降雪、道路结冰和雷暴预警低一个级别。在级别相同的预警中，先结束的排在前面。因此，每个列表的第一项与对应传感器在其属性中描述的预警相同。

每一项包含以下字段：

- `warning_id`：GeoSphere Austria 分配给该预警的标识符。
- `change_id`：GeoSphere Austria 分配给该预警的变更标识符。
- `course_id`：该预警此时间段的标识符。
- `type`：天气事件的类型。为 `storm`、`rain`、`snow`、`black_ice`、`thunderstorm`、`heat` 或 `cold` 之一。
- `level`：此时间段内预警的严重程度。为 `yellow`、`orange` 或 `red` 之一。
- `start`：此时间段的开始时间，采用 ISO 8601 格式。
- `end`：此时间段的结束时间，采用 ISO 8601 格式。
- `text`：预警的简短摘要。
- `impacts`：天气事件的预期影响。
- `recommendations`：GeoSphere Austria 建议您采取的措施。
- `meteo_text`：对天气形势的描述。
- `update_reason`：GeoSphere Austria 给出的预警更新原因（如有）。

GeoSphere Austria 未提供的文本字段为空。

```yaml
active_warnings:
  - warning_id: 4149
    change_id: 6
    course_id: 12
    type: storm
    level: orange
    start: "2023-03-27T06:00:00+00:00"
    end: "2023-03-27T16:00:00+00:00"
    text: >
      Orange storm warning from Mon, 27.03.2023 08:00
      until Mon, 27.03.2023 18:00
    impacts: "* Branches may fall and objects may be thrown around."
    recommendations: "* Be careful in forests, parks and avenues!"
    meteo_text: "Strong northwest winds with gusts between 60 and 80 km/h."
    update_reason: ""
advance_warnings: []
```

## 良好实践

- 此动作返回最近一次更新的预警。它不会向 GeoSphere Austria 请求新数据。该集成每 5 分钟更新一次预警。
- 如果最近一次更新失败，此动作会失败并显示消息 **Weather warnings are unavailable because the last update failed.**。同时，预警传感器将不可用。在下一次成功更新后，此动作将恢复工作。
- 位置必须已加载。如果您禁用了该位置，或其设置失败，此动作将失败。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在严重预警开始时说明该怎么做

当前生效的预警级别传感器告诉您有严重预警正在生效。发送一条通知，说明 GeoSphere Austria 的预期和建议。

列表中的第一项并不总是最严重的预警，因为高温和低温预警的级别较低。因此，此示例选取第一条橙色或红色预警。

- **触发器**：状态改变
  - **实体**：Innsbruck 当前生效预警级别（`sensor.innsbruck_active_warning_level`）
  - **到**：Orange、Red
- **动作**：GeoSphere Austria Warnings: Get warnings
  - **Location**：Innsbruck
  - **Response variable**：`warnings`
- **动作**：定义变量
  - `warning`：第一条级别为橙色或红色的生效预警
- **动作**：发送通知消息
  - **Target**：My Device（`notify.my_device`）
  - **Title**：`{{ warning.text }}`
  - **Message**：`{{ warning.impacts }} {{ warning.recommendations }}`

<details>
<summary>解释严重警告的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Explain severe weather warning"
  triggers:
    - trigger: state
      entity_id: sensor.innsbruck_active_warning_level
      to:
        - orange
        - red
  actions:
    - action: geosphere_austria_warnings.get_warnings
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
      response_variable: warnings
    - variables:
        warning: >
          {{ warnings.active_warnings
             | selectattr('level', 'in', ['orange', 'red'])
             | first }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "{{ warning.text }}"
        message: >
          {{ warning.impacts }}
          {{ warning.recommendations }}
```

</details>

</details>

### 自动化：即将到来的预警的每日早晨摘要

每天早晨，获取所有稍后开始的预警列表，以便您规划一天。

- **触发器**：时间
  - **At**：07:00
- **动作**：GeoSphere Austria Warnings: Get warnings
  - **Location**：Innsbruck
  - **Response variable**：`warnings`
- **条件**：模板
  - **Value template**：`{{ warnings.advance_warnings | count > 0 }}`
- **动作**：发送通知消息
  - **Target**：My Device（`notify.my_device`）
  - **Title**：`Upcoming weather warnings`
  - **Message**：每条预警的级别、类型和开始时间，如 YAML 示例中所示。

<details>
<summary>早晨汇总即将到来的警告的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Morning summary of upcoming weather warnings"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: geosphere_austria_warnings.get_warnings
      data:
        config_entry_id: YOUR_CONFIG_ENTRY_ID
      response_variable: warnings
    - condition: template
      value_template: "{{ warnings.advance_warnings | count > 0 }}"
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Upcoming weather warnings"
        message: |
          {% for warning in warnings.advance_warnings -%}
          - {{ warning.level }} {{ warning.type }} warning, starts
            {{ warning.start | as_datetime | as_local }}
          {% endfor %}
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
