---
title: 获取逐分钟预报
action: openweathermap.get_minute_forecast
domain: openweathermap
response: required
description: 从 OpenWeatherMap 获取未来一小时的逐分钟降水预报。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取逐分钟预报

使用此动作获取未来一小时的逐分钟降水预报，例如用于决定是否启动花园洒水器，或在降雨来临前给自己发送提醒。它会返回未来 60 分钟每分钟的降雨或降雪预报，作为[响应数据](/home-assistant/docs/automation/action/#action-response-data)。

:::important
逐分钟预报仅在 OpenWeatherMap 集成模式设置为 `v3.0` 时可用。如果模式设置为 `current`、`forecast` 或 `air pollution`，该动作将失败。
:::

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取逐分钟预报：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OpenWeatherMap: Get minute forecast**。
6. 选择您想要获取预报的 OpenWeatherMap 天气实体。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `weather_forecast`。
8. 选择 **Save**。

### 界面中的选项

此动作除目标外没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `openweathermap.get_minute_forecast`。由于它会返回数据，您需要将结果存储在响应变量中。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: openweathermap.get_minute_forecast
  target:
    entity_id: weather.openweathermap
  response_variable: weather_forecast
```

</details>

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

该动作会返回每个目标天气实体的预报，以其实体 ID 作为键。对于每个实体，响应包含一个 `forecast` 字段，其中包含 60 个条目的列表，对应未来一小时的每一分钟。每个条目具有以下字段：

- `datetime`：预报状况的时间。
- `precipitation`：预报的降水量，单位为毫米每小时。

一个精简的响应示例如下：

```yaml
weather.openweathermap:
  forecast:
    - datetime: "2024-10-19T18:59:00+00:00"
      precipitation: 5.46
    - datetime: "2024-10-19T19:00:00+00:00"
      precipitation: 5.62
    - datetime: "2024-10-19T19:01:00+00:00"
      precipitation: 5.62
```

## 了解更多

- 预报覆盖接下来的 60 分钟，每分钟一个条目。
- `precipitation` 值为 0 表示该分钟预计没有降雨或降雪。
- 预报的准确性取决于 OpenWeatherMap 为您所在位置提供的数据。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
