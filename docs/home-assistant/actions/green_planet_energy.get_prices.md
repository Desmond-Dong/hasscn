---
title: 获取电价
action: green_planet_energy.get_prices
domain: green_planet_energy
response: required
description: 从 Green Planet Energy 获取即将到来的 15 分钟电价时段。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - green_planet_energy.get_cheapest_duration
search: false
---

# 获取电价

使用此动作获取即将到来的 15 分钟电价时段。它通过响应变量返回价格，因此你可以在同一自动化或脚本的后续步骤中使用这些价格。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

此动作返回数据，而不会更改你家中的任何内容，因此需要有个地方存放其结果。请将其与模板传感器配合使用，就像[将即将到来的价格显示为图表](/home-assistant/integrations/green_planet_energy/#show-upcoming-prices-as-a-chart)示例中那样。

要从自动化或脚本获取价格：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新自动化，请在 **When** 部分添加触发器。脚本不需要触发器。它们会在其他内容调用它们时运行。
4. 在 **Then do** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Green Planet Energy: 获取电价**。
6. 在 **配置条目** 下，选择你的 Green Planet Energy 集成。
7. 将 **小时数** 设置为要获取的小时数。
8. 选择 **保存**。

随后，价格会存入你设置的模板传感器中，可直接在仪表盘上使用。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

- **`配置条目`**（必需）：要从中获取价格的 Green Planet Energy 集成。
- **`小时数`**（必需）：要返回的小时数，从当前 15 分钟时段开始。接受 0.25 到 24，以 0.25 为步长。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `green_planet_energy.get_prices`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: green_planet_energy.get_prices
  data:
    config_entry_id: 1234567890abcdef1234567890abcdef
    hours: 6
  response_variable: result
```

</details>

这会获取接下来 6 小时的价格，并将响应存储到 `result` 中。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要从中获取价格的 Green Planet Energy 配置条目的 ID。 先在 UI 中构建一次此动作，然后切换到 YAML 以查看你的配置条目的 ID。
- **`hours`**（`float`，必需）：要返回的小时数，从当前 15 分钟时段开始。 接受 0.25 到 24，以 0.25 为步长。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应是一个映射，包含请求的小时数和价格时段列表。超出可用数据范围（今天和明天）的时段会被省略。

- `hours_requested`：请求的小时数。
- `prices`：返回的 15 分钟价格时段列表。每个时段包括：
  - `start`：时段开始时间戳，采用 ISO 8601 格式。
  - `end`：时段结束时间戳，采用 ISO 8601 格式。
  - `price`：电价，单位为 EUR/kWh。

缩短后的响应示例：

```yaml
hours_requested: 2.0
prices:
  - start: "2026-03-24T10:00:00+01:00"
    end: "2026-03-24T10:15:00+01:00"
    price: 0.284375
  - start: "2026-03-24T10:15:00+01:00"
    end: "2026-03-24T10:30:00+01:00"
    price: 0.28125
```

## 须知

- 价格会发布今天和明天的数据。如果你请求的小时数超过这个范围，没有数据的时段会从响应中剔除，而不是以零返回。
- 明天的价格并非全天都可用。在它们发布之前，如果请求范围延伸到明天，返回的时段数会少于你请求的数量。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [获取最便宜的时间窗口](/home-assistant/actions/green_planet_energy.get_cheapest_duration/)：在选定的时间范围内，查找给定时长下最便宜的时间窗口。
