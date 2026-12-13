---
title: 获取分钟级预报
action: tomorrowio.get_minute_forecast
domain: tomorrowio
response: required
description: 获取某个位置的分钟级预报（临近预报），间隔为该位置配置的时长。数据来自最近一次计划更新，因此此动作不会使用任何 API 请求。降水量是每个间隔内的预期降水量，使用天气实体的降水量单位。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - weather.get_forecasts
search: false
---

# 获取分钟级预报

使用此动作获取您的某个 Tomorrow.io 天气实体的短期预报，也称为临近预报（nowcast）。它将近期未来划分为短时间间隔，因此您可以判断雨是否即将开始以及预计何时停止。

这比 `weather.get_forecasts` 动作的小时级预报更详细。当时间点很重要时可以使用它，例如在雨到达您家前几分钟给自己发送提醒。

每个间隔的长度是该位置的**Minutes between NowCast forecasts**（NowCast 预报间隔分钟数）设置：1、5、15、30 或 60 分钟。此动作最多返回 30 个间隔，因此 1 分钟设置覆盖接下来的半小时，60 分钟设置覆盖接下来的 30 小时。Tomorrow.io 提供的短于 60 分钟间隔的预报最多覆盖未来 6 小时，因此 15 分钟和 30 分钟设置返回的间隔较少。要更改此设置，请[重新配置该位置](/home-assistant/integrations/tomorrowio/#changing-a-location)。

此动作返回集成最近一次计划更新的数据，因此不会使用您的任何 Tomorrow.io API 请求，您可以随意频繁调用。数据的新鲜度取决于该次更新，已经结束的间隔会被排除。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取分钟级预报：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要读取的数据。在 **By target** 下（参见[目标](#targets)），选择您想要获取预报的 Tomorrow.io 天气实体。您也可以选择一个区域、设备或标签。
6. 从该目标显示的动作中，选择 **Tomorrow.io: Get minute forecast**。
7. 在 **Response variable** 字段中，输入一个名称来存储数据，例如 `nowcast`。
8. 选择 **Save**。

### 界面中的选项

此动作除了目标之外没有任何选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `tomorrowio.get_minute_forecast`。由于它返回数据，请将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tomorrowio.get_minute_forecast
  target:
    entity_id: weather.home_daily
  response_variable: nowcast
```

</details>

这会将 `weather.home_daily` 的临近预报存储在 `nowcast` 中。

### YAML 中的选项

此动作除了目标之外没有任何选项。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Tomorrow.io weather entity 运行动作。

- **实体**：一个特定的 Tomorrow.io weather entity，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 Tomorrow.io weather entity。
- **区域**：某个房间或区域中的所有 Tomorrow.io weather entity。
- **楼层**：某个楼层上的所有 Tomorrow.io weather entity。
- **标签**：共享某个标签的所有 Tomorrow.io weather entity。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 Tomorrow.io weather entity。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应的结构与 `weather.get_forecasts` 的响应相同。它以每个目标天气实体的实体 ID 为键，并且对于每个实体，它包含一个 `forecast` 列表，按时间顺序每个间隔对应一个条目。每个条目可以包含以下字段：

- `datetime`：间隔开始的时间。
- `condition`：预期的天气状况，例如 `sunny` 或 `rainy`。
- `precipitation`：该间隔内的预期降水量。
- `precipitation_probability`：降水的可能性，从 0 到 100。
- `temperature`：预期温度。
- `dew_point`：预期露点。
- `humidity`：预期相对湿度，以百分比表示。
- `wind_bearing`：预期风向，以度为单位。
- `wind_speed`：预期风速。

数值使用天气实体的单位，与 `weather.get_forecasts` 相同。`precipitation` 值不会四舍五入，因为短间隔内的降水量可能非常小。当 Tomorrow.io 未提供某个字段的值时，该字段会被省略；当尚无临近预报数据时，列表为空。

一个简化的响应示例如下：

```yaml
weather.home_daily:
  forecast:
    - datetime: "2026-11-12T17:55:00+00:00"
      condition: rainy
      precipitation: 0.1
      precipitation_probability: 75
      temperature: 8.2
      wind_bearing: 315
      wind_speed: 14.4
    - datetime: "2026-11-12T18:00:00+00:00"
      condition: cloudy
      precipitation: 0
      precipitation_probability: 10
      temperature: 8.1
      wind_bearing: 312
      wind_speed: 13.7
```

## 温馨提示

- 每个条目覆盖一个所配置长度的间隔，从其 `datetime` 开始。
- 降水量是每个间隔的量，而不是每小时。要获取某个时间段的总降水量，请将该时间段内各间隔的降水量相加。
- 更改间隔长度会重新加载集成，从而获取新数据。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在下雨前获得提醒

每 5 分钟检查一次临近预报，当预计未来半小时内会下雨时发送通知。如果已经在下雨，则保持安静，因此您只会在雨开始前收到提醒。由于此动作不使用任何 API 请求，频繁检查不会产生任何费用。

- **触发器**：时间模式，每 5 分钟
- **动作**：Tomorrow.io: Get minute forecast
  - **目标**：Home Daily（`weather.home_daily`）
  - **响应变量**：`nowcast`
- **条件**：模板，当前没有下雨且预计 30 分钟内会下雨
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
      minutes: /5
  actions:
    - action: tomorrowio.get_minute_forecast
      target:
        entity_id: weather.home_daily
      response_variable: nowcast
    - variables:
        intervals: "{{ nowcast['weather.home_daily']['forecast'] }}"
        next_rain: >
          {{ intervals | selectattr('precipitation', 'defined')
             | selectattr('precipitation', '>', 0) | first | default(none) }}
    - condition: template
      value_template: >
        {{ next_rain is not none
           and 0 < as_timestamp(next_rain['datetime'])
                   - now().timestamp() < 1800 }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Rain expected in about
          {{ ((as_timestamp(next_rain['datetime'])
               - now().timestamp()) / 60) | round | int }} minutes.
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
