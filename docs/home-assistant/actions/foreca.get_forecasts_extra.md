---
title: 获取额外预报值
action: foreca.get_forecasts_extra
domain: foreca
response: required
description: 检索标准预报中没有位置的 Foreca 预报值，例如降水类型、雪、太阳辐射、日照、日出以及每日预报的范围。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取额外预报值

**获取额外预报值**动作返回标准 [`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/) 动作没有对应字段的预报值，例如降水类型、积雪量和积雪深度、太阳辐射、日照时长、日出和日落时间，以及每天预报的可信度。

例如，可以用它根据预期的太阳辐射规划太阳能充电，在早晨通勤前预警道路积雪，或者当哪怕四分之一的预报场景出现霜冻时保护植物。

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

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取额外预报值：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要读取的数据。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要读取的 Foreca 天气实体。您也可以选择一个区域、一个设备或一个标签。
6. 从该目标显示的动作中，选择 **Get extra forecast values**。
7. 选择要检索的 **Forecast type**。
8. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `extra_forecast`。
9. 选择 **Save**。

### 用户界面中的选项

- **`Forecast type`**（必需）：要返回其值的预报。可以是每日或每小时。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `foreca.get_forecasts_extra`。由于此动作返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: foreca.get_forecasts_extra
  target:
    entity_id: weather.home
  data:
    type: daily
  response_variable: extra_forecast
```

</details>

### YAML 中的选项

- **`type`**（`string`，必需）：要返回其值的预报。可以是 `daily` 或 `hourly`。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应是目标天气实体的映射，每个实体包含一个 `forecast` 字段。`forecast` 字段是一个列表，每小时或每天一个条目，与 `weather.get_forecasts` 的条目相对应。数值使用天气实体的单位。预报中不包含的值为 `null`，因此在计算或比较中使用该值之前请先检查。

每个每小时条目包括：

- `datetime`：数值对应的时间。
- `precipitation_type`：`rain`、`mixed` 或 `snow`。
- `snow_accumulation`：在以 `datetime` 结束的一小时内降落的雪的厚度，单位为降水单位。
- `snow_depth`：地面上的积雪深度，单位为降水单位。
- `solar_radiation`：地面处的太阳辐射，单位为 W/m²。
- `thunderstorm_probability`：雷暴的概率，以百分比表示。
- `visibility`：能见度，单位为能见度单位。

每个每日条目包括：

- `datetime`：您 Home Assistant 时区中一天的开始。
- `apparent_templow`：最低体感温度。
- `max_humidity` 和 `min_humidity`：最高和最低相对湿度，以百分比表示。
- `min_dew_point`：最低露点。
- `min_visibility`：最低能见度。
- `snow_accumulation`：当天降落的雪的厚度，单位为降水单位。
- `snow_depth`：地面上的积雪深度，单位为降水单位。
- `sunshine_duration`：日照时数。
- `solar_radiation_sum`：一天内到达地面的太阳能量，单位为 Wh/m²。
- `sunrise` 和 `sunset`：日出和日落时间，UTC 格式。
- `confidence`：Foreca 对预报的信心程度：`good`、`normal` 或 `low`。
- `temperature_ensemble` 和 `templow_ensemble`：Foreca 集合预报各场景中最高和最低温度的分布范围。键 `p000`、`p025`、`p050`、`p075` 和 `p100` 分别为最低值、下四分位数、中位数、上四分位数和最高值。
- `precipitation_ensemble`：各场景中当天降水量的分布范围，单位为降水单位。键 `p010` 到 `p090` 分别为第 10、25、50、75 和 90 百分位数。

对于 `daily` 预报，响应类似于以下内容：

<details>
<summary>示例 YAML 配置</summary>

```yaml
output: |
  weather.home:
    forecast:
      - datetime: "2026-11-06T00:00:00+02:00"
        apparent_templow: -4.34
        max_humidity: 99
        min_humidity: 58
        min_dew_point: -0.99
        min_visibility: 10.0
        snow_accumulation: 0.0
        snow_depth: 0.0
        sunshine_duration: 5.35
        solar_radiation_sum: 921
        sunrise: "2026-11-06T05:54:46+00:00"
        sunset: "2026-11-06T14:11:42+00:00"
        confidence: good
        temperature_ensemble:
          p000: 3.69
          p025: 4.02
          p050: 4.02
          p075: 4.02
          p100: 4.36
        templow_ensemble:
          p000: -1.28
          p025: -0.94
          p050: -0.61
          p075: -0.44
          p100: 0.38
        precipitation_ensemble:
          p010: 0
          p025: 0
          p050: 0
          p075: 0
          p090: 0
```

</details>

## 值得了解的信息

- 此动作读取集成（integration）已经获取的预报，因此不会使用额外的请求。
- 积雪量和积雪深度是雪的厚度，而不是其水当量。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
