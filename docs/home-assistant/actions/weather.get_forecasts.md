---
title: 获取天气预报
action: weather.get_forecasts
domain: weather
response: required
description: 从一个或多个天气实体中检索预报。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取天气预报

使用此动作（action）从一个或多个天气实体中检索预报，例如读取明天的天气，或根据降雨概率驱动自动化（automation）。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取天气预报：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要读取的天气实体。您也可以选择一个区域（area）、设备（device）或标签（label）。
6. 在该目标显示的动作中，选择 **Get weather forecasts**。
7. 选择要检索的 **Forecast type**。
8. 在 **Response variable** 字段中，输入一个用于存储预报数据的名称。请选择一个简短且能反映其内容的描述性名称，例如 `berlin_forecast`。您将在后续步骤中使用此名称来读取预报。
9. 选择 **Save**。

### 用户界面中的选项

- **`Forecast type`**（可选）：要检索的预报范围。可选 daily、hourly 或 twice daily。未设置时默认为 daily。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `weather.get_forecasts`。将结果存储在响应变量（response variable）中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: weather.get_forecasts
  target:
    entity_id:
      - weather.home
      - weather.toronto_forecast
  data:
    type: hourly
  response_variable: weather_forecast
```

</details>

这将返回两个天气实体的小时预报。

### YAML 中的选项

- **`type`**（`string`，必需）：要检索的预报范围。可选 `daily`、`hourly` 或 `twice_daily`。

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

响应以您指定的每个天气实体为键，包含一个 `forecast` 列表。列表中的每一项描述某一给定时间点的预报状况，并包含以下字段：

- `datetime`: 预报状况的时间。
- `is_daytime`: 预报时段是否在白天。仅对 `twice_daily` 预报设置。
- `condition`: 天气状况。
- `apparent_temperature`: 体感温度，单位由 `temperature_unit` 状态属性指示。
- `temperature`: 温度，单位由 `temperature_unit` 状态属性指示。当同时提供 `templow` 时，这是较高的温度。
- `templow`: 较低的温度，单位由 `temperature_unit` 状态属性指示。
- `dew_point`: 露点温度，单位由 `temperature_unit` 状态属性指示。
- `humidity`: 相对湿度，以百分比表示。
- `cloud_coverage`: 云量，以百分比表示。
- `precipitation`: 降水量，单位由 `precipitation_unit` 状态属性指示。
- `precipitation_probability`: 降水概率，以百分比表示。
- `pressure`: 气压，单位由 `pressure_unit` 状态属性指示。
- `uv_index`: 紫外线指数。
- `wind_bearing`: 风向，以方位角（度）或基本方位表示。
- `wind_gust_speed`: 阵风风速，单位由 `wind_speed_unit` 状态属性指示。
- `wind_speed`: 风速，单位由 `wind_speed_unit` 状态属性指示。

响应的简化示例如下：

```yaml
weather.home:
  forecast:
    - datetime: "2023-12-07T13:00:00+00:00"
      condition: cloudy
      temperature: 0.1
      dew_point: -1.9
      humidity: 86
      precipitation: 0
      precipitation_probability: 0
      wind_bearing: 241.19
      wind_speed: 16.88
    - datetime: "2023-12-07T14:00:00+00:00"
      condition: cloudy
      temperature: 0.8
      dew_point: -2.8
      humidity: 77
      precipitation: 0
      precipitation_probability: 0
      wind_bearing: 232.41
      wind_speed: 17.82
weather.toronto_forecast:
  forecast:
    - datetime: "2023-12-07T14:00:00+00:00"
      condition: snowy
      temperature: 0
      precipitation_probability: 40
```

## 需要了解的信息

- 天气实体可能不会提供所有字段。不可用的字段将从预报中省略。
- 天气实体仅支持其提供的预报类型，例如 daily、hourly 或 twice daily。请确保实体支持您请求的类型。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
