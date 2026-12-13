---
title: 获取分钟级预报
action: google_weather.get_minute_forecast
domain: google_weather
response: required
description: 获取最多 6 小时的降水预报（临近预报）。数值以天气实体的降水单位返回；降雪量是液态水当量，而非积雪深度。与缓存的预报不同，每次调用都会向 Google Weather API 发起实时请求，并计入您的配额。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - weather.get_forecasts
search: false
---

# 获取分钟级预报

使用此动作可为您的某个 Google Weather 实体获取短期降水预报，也称为临近预报（nowcast）。它以短时间段覆盖未来最多 6 小时，因此您可以判断雨是否即将开始、可能下多大，以及预计何时停止。

这比实体本身提供的小时预报更详细。在时间点很重要时可以使用它，例如在雨到达您家前几分钟给自己发送提醒，或者在阵雨即将来临时暂缓浇灌。

:::important
与 `weather.get_forecasts` 动作不同，每次调用此动作都会向 Google 发送一个新请求，并计入您的 API 配额。

Google Weather 集成本身每月已为每个已配置的位置使用约 4,464 次请求，而每月免费额度为 10,000 次请求。这为单个位置每月留下大约 5,500 次调用，即大约每 8 分钟一次。如果配置了两个位置，余量就少得多了。

请按您自己选择的计划调用此动作，例如时间模式，或仅在其他情况使检查预报变得有价值时调用。不要从会自行重新渲染的模板中调用它，并在超出免费使用上限之前查阅 [Google 开发者文档中的计费部分](https://developers.google.com/maps/documentation/weather/usage-and-billing)。
:::

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取分钟级预报：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要获取预报的 Google Weather 天气实体。您也可以选择一个区域、设备或标签。
6. 在为该目标显示的动作中，选择 **Google Weather: Get minute forecast**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `nowcast`。
8. 选择 **Save**。

### UI 中的选项

此动作除目标外没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `google_weather.get_minute_forecast`。由于它会返回数据，请将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: google_weather.get_minute_forecast
  target:
    entity_id: weather.home
  response_variable: nowcast
```

</details>

这会将 `weather.home` 的临近预报存储在 `nowcast` 中。

### YAML 中的选项

此动作除目标外没有其他选项。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 weather 实体 运行动作。

- **实体**：一个特定的 weather 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 weather 实体。
- **区域**：某个房间或区域中的所有 weather 实体。
- **楼层**：某个楼层上的所有 weather 实体。
- **标签**：共享某个标签的所有 weather 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 weather 实体。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应以每个目标天气实体的实体 ID 为键。对于每个实体，响应包含：

- `start_time`：整个预报的开始时间。
- `end_time`：整个预报的结束时间。
- `segments`：按时间顺序排列的预报时间段列表。

每个时间段包含以下字段：

- `start_time`：时间段的开始时间。
- `end_time`：时间段的结束时间。
- `precipitation_type`：预期的降水类型。取值为 `none`、`rain`、`snow` 或 `hail` 之一。如果 Google 未指定类型，则为空。
- `precipitation_probability`：降水的可能性，范围为 0 到 100。
- `precipitation`：预期的液态降水量。
- `snowfall_amount`：预期的降雪量，以其液态水当量表示，而非积雪深度。
- `intensity`：预期的降水强度。取值为 `none`、`light`、`mid_light`、`moderate`、`mid_moderate`、`heavy` 或 `mid_heavy` 之一。如果 Google 未指定强度，则为空。

`precipitation` 和 `snowfall_amount` 值使用天气实体的降水单位，与 `weather.get_forecasts` 相同。它们不会四舍五入，因为短时间段内的量可能非常小。当 Google 未提供数值时，两者均为空，这在干燥时间段很常见，因此请在模板中对此进行防护。

一个简化的示例响应如下所示：

```yaml
weather.home:
  start_time: "2025-06-01T00:00:00Z"
  end_time: "2025-06-01T06:00:00Z"
  segments:
    - start_time: "2025-06-01T00:00:00Z"
      end_time: "2025-06-01T00:02:00Z"
      precipitation_type: rain
      precipitation_probability: 62
      precipitation: 0.5
      snowfall_amount: 0.0
      intensity: moderate
    - start_time: "2025-06-01T00:02:00Z"
      end_time: "2025-06-01T00:04:00Z"
      precipitation_type: none
      precipitation_probability: 0
      precipitation:
      snowfall_amount:
      intensity: none
```

要将结果作为实体保留，请将其存储在基于触发器的模板传感器中。下面这个传感器会倒计时距离预期降水开始的分钟数，并在未来 6 小时内没有预期降水时显示为 `unknown`：

```yaml
template:
  - triggers:
      - trigger: time_pattern
        minutes: /15
    actions:
      - action: google_weather.get_minute_forecast
        target:
          entity_id: weather.home
        response_variable: nowcast
    sensor:
      - name: "Precipitation starts in"
        unique_id: google_weather_precipitation_starts_in
        unit_of_measurement: min
        state: >
          {% raw %}
          {% set ns = namespace(starts_in=none) %}
          {% for segment in nowcast['weather.home']['segments']
             if ns.starts_in is none %}
            {% if segment['precipitation_type'] not in ['none', none]
                  and as_timestamp(segment['end_time'])
                      > now().timestamp() %}
              {% set minutes = (as_timestamp(segment['start_time'])
                                - now().timestamp()) / 60 %}
              {% set ns.starts_in = [minutes, 0] | max %}
            {% endif %}
          {% endfor %}
          {% if ns.starts_in is not none %}
            {{ ns.starts_in | round | int }}
          {% endif %}
          {% endraw %}
```

循环会跳过已经结束的时间段，因此传感器永远不会报告负的倒计时。状态为 `0` 表示现在正在降水，`unknown` 表示未来 6 小时内没有预期降水。

此示例每 15 分钟刷新一次，每月增加约 2,900 次调用。这与一个已配置位置可以兼容，但与两个不行。在复制此频率之前，请根据您自己的设置核对上面的计算。

## 需要了解的信息

- 预报覆盖未来最多 6 小时。时间段长度为 2 或 15 分钟，取决于位置，因此不要假设时间段长度或时间段数量是固定的。
- Google 将此预报作为一项实验性、正式发布前的功能提供。它返回的数据及其在您所在地区的可用性可能会发生变化。
- `precipitation_type` 为 `none` 的时间段表示该时间段内没有预期降水。
- Google Maps Platform 条款要求这些预报值的保存时间不得超过一小时，因此请勿将它们归档到长期统计中。
- 预报的准确性取决于 Google 为您所在位置提供的数据。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在雨开始前获得提醒

每 15 分钟检查一次临近预报，并在预期未来半小时内开始降水时发送通知。当降水已经在下时它会保持安静，因此您只会在雨开始前收到通知。由于它每 15 分钟检查一次并前瞻 30 分钟，它通常会就同一场雨通知您两次：第一次提醒，然后在临近开始时再提醒一次。

按此频率，该自动化每月增加约 2,900 次调用，与一个已配置位置兼容，但与两个不行。

- **触发器**：时间模式，每 15 分钟
- **动作**：Google Weather: Get minute forecast
  - **目标**：Home（`weather.home`）
  - **响应变量**：`nowcast`
- **条件**：模板，现在没有降水且下一次降水将在 30 分钟内开始
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>下雨前提前提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Warn me before rain starts"
  triggers:
    - trigger: time_pattern
      minutes: /15
  actions:
    - action: google_weather.get_minute_forecast
      target:
        entity_id: weather.home
      response_variable: nowcast
    - variables:
        next_segment: >
          {% set ns = namespace(segment=none) %}
          {% for segment in nowcast['weather.home']['segments']
             if ns.segment is none %}
            {% if segment['precipitation_type'] not in ['none', none]
                  and as_timestamp(segment['end_time'])
                      > now().timestamp() %}
              {% set ns.segment = segment %}
            {% endif %}
          {% endfor %}
          {{ ns.segment }}
    - condition: template
      value_template: >
        {{ next_segment is not none
           and 0 < as_timestamp(next_segment['start_time'])
                   - now().timestamp() < 1800 }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {{ next_segment['precipitation_type'] }} expected in about
          {{ ((as_timestamp(next_segment['start_time'])
               - now().timestamp()) / 60) | round | int }} minutes.
```

</details>

</details>

### 自动化：雨要来时跳过洒水器

在傍晚浇水运行之前，检查临近预报，仅在未来 6 小时内没有预期明显降雨时才打开洒水器。此示例会累加预报数值，跳过无数值的时间段。阈值 `1` 以您天气实体的降水单位表示，因此此示例假设为毫米。如果您的实体使用英寸，请改用诸如 `0.04` 的值。

- **触发器**：时间，19:00:00
- **动作**：Google Weather: Get minute forecast
  - **目标**：Home（`weather.home`）
  - **响应变量**：`nowcast`
- **条件**：模板，预期总降雨量少于 1 mm
- **动作**：打开开关
  - **目标**：Sprinklers

<details>
<summary>即将下雨时跳过喷灌的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Water the garden unless rain is coming"
  triggers:
    - trigger: time
      at: "19:00:00"
  actions:
    - action: google_weather.get_minute_forecast
      target:
        entity_id: weather.home
      response_variable: nowcast
    - condition: template
      value_template: >
        {{ nowcast['weather.home']['segments']
           | map(attribute='precipitation')
           | select
           | sum < 1 }}
    - action: switch.turn_on
      target:
        entity_id: switch.sprinklers
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [获取天气预报](/home-assistant/actions/weather.get_forecasts/)：从一个或多个天气实体中检索预报。
