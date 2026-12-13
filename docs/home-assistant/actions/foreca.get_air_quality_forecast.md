---
title: 获取空气质量预报
action: foreca.get_air_quality_forecast
domain: foreca
description: 获取 Foreca 空气质量指数预报，可按小时获取最多 85 小时，或按天获取四天。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取空气质量预报

**获取空气质量预报**动作返回某个位置预报的美国 EPA 空气质量指数，可按小时获取最多 85 小时，或按天获取四天。在该指数中，数值越高表示空气越差，50 以内的数值被视为良好。完整量表请参阅 AirNow 上的 [AQI basics](https://www.airnow.gov/aqi/aqi-basics/)。例如，可以在空气清洁时给房屋通风，或在臭氧或颗粒物浓度升高之前提醒敏感人群。

Home Assistant 不将预报保存在实体中，因此未来数小时和数天的数据可通过[响应数据](/home-assistant/docs/automation/action/#action-response-data)获取。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Foreca weather entity 运行动作。

- **实体**：一个特定的 Foreca weather entity，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 Foreca weather entity。
- **区域**：某个房间或区域中的所有 Foreca weather entity。
- **楼层**：某个楼层上的所有 Foreca weather entity。
- **标签**：共享某个标签的所有 Foreca weather entity。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 Foreca weather entity。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取空气质量预报：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择要读取的数据。在 **By target** 下（参见[目标](#targets)），选择你想要获取预报的位置对应的 Foreca 天气实体。你也可以选择一个区域、设备或标签。
6. 在该目标显示的动作中，选择 **Get air quality forecast**。
7. 选择要获取的 **Forecast type**。
8. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `air_quality`。
9. 选择 **Save**。

### UI 中的选项

- **`Forecast type`**（必需）：要返回的预报。**Daily** 或 **Hourly**。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `foreca.get_air_quality_forecast`。由于该动作会返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: foreca.get_air_quality_forecast
  target:
    entity_id: weather.home
  data:
    type: hourly
  response_variable: air_quality
```

</details>

### YAML 中的选项

- **`type`**（`string`，必需）：要返回的预报。`daily` 或 `hourly`。

## 响应数据

响应是一个以目标天气实体为键的映射，每个实体包含一个 `forecast` 字段。`forecast` 字段是一个列表，每小时（最多 85 小时）或每天（四天）一个条目。API 返回的没有有效时间的某小时或某天会被省略，因此列表可能会更短。每个条目包括：

- `datetime`：该小时的开始时间，或你 Home Assistant 时区中该天的开始时间。
- `aqi`：总体空气质量指数。
- `dominant_pollutant`：决定该指数的污染物：`carbon_monoxide`、`nitrogen_dioxide`、`ozone`、`pm10`、`pm25` 或 `sulphur_dioxide`。当 Foreca 未指明污染物或指明的污染物不在此列表中时，该值为 `null`。
- `aqi_co`、`aqi_no2`、`aqi_o3`、`aqi_so2`、`aqi_pm10` 和 `aqi_pm25`：每种污染物的指数。

对于 `hourly` 预报，响应类似于：

<details>
<summary>示例 YAML 配置</summary>

```yaml
output: |
  weather.home:
    forecast:
      - datetime: "2026-11-09T16:00:00+02:00"
        aqi: 31
        dominant_pollutant: ozone
        aqi_co: 1
        aqi_no2: 4
        aqi_o3: 31
        aqi_so2: 0
        aqi_pm10: 9
        aqi_pm25: 17
```

</details>

## 注意事项

- 每次调用都会从 Foreca Weather API 请求最新数据：它所针对的每个 Foreca 天气实体会产生一个请求，并计入你套餐的每日请求限额。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
