---
title: 获取最便宜的时间窗口
action: green_planet_energy.get_cheapest_duration
domain: green_planet_energy
response: required
description: 在选定的时间范围内，查找给定时长下最便宜的时间窗口。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - green_planet_energy.get_prices
search: false
---

# 获取最便宜的时间窗口

使用此动作可以为耗时在 0.5 到 24 小时之间的任务（例如运行洗碗机或为电池充电）查找最便宜的连续时间窗口。它会通过响应变量返回结果，因此您可以在同一自动化（automation）或脚本（script）的后续步骤中使用它。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

此动作返回数据而不是改变家中的某些东西，因此需要一个地方来存放其结果。请将它与模板传感器（template sensor）搭配使用，例如[为您的洗碗机找到最便宜的时间](/home-assistant/integrations/green_planet_energy/#find-the-cheapest-time-for-your-dishwasher)示例。

要从自动化或脚本中查找最便宜的时间窗口：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他东西调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Green Planet Energy: Get cheapest time window**。
6. 将 **Duration** 设置为该任务需要的小时数。
7. _可选_：设置 **Time range** 以将搜索限制在白天或夜间时段。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Duration`**（必需）：任务需要多少小时。接受 0.5 到 24，步长为 0.25。
- **`Time range`**：要搜索的时段：**Full day (00:00-24:00)**、**Day (06:00-18:00)** 或 **Night (18:00-06:00)**。默认为全天。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `green_planet_energy.get_cheapest_duration`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: green_planet_energy.get_cheapest_duration
  data:
    duration: 3.5
    time_range: night
  response_variable: cheapest
```

</details>

### YAML 中的选项

- **`duration`**（`float`，必需）：任务需要多少小时。接受 0.5 到 24，步长为 0.25。
- **`time_range`**（`string`，可选，默认 `full_day`）：要搜索的时段。接受的值为 `full_day`、`day` （06:00 至 18:00）和 `night`（18:00 至 06:00）。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应是一个映射，描述找到的最便宜的时间窗口：

- `duration`：请求的时长（小时）。
- `average_price`：该时间窗口内的平均电价（EUR/kWh）。
- `start_time`：时间窗口的开始时间，采用 ISO 8601 格式。
- `end_time`：时间窗口的结束时间，采用 ISO 8601 格式。
- `hours_until_start`：距离时间窗口开始还剩多少小时。
- `time_range`：所搜索的时间范围。

响应示例：

```yaml
duration: 6.25
average_price: 0.1985
start_time: "2026-06-20T11:00:00+02:00"
end_time: "2026-06-20T17:15:00+02:00"
hours_until_start: 13.3
time_range: day
```

## 需要了解的信息

- 时间窗口总是从整点开始，尽管价格是按 15 分钟的时段发布的。
- 如果将 **Time range** 留空，则搜索全天。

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



- [获取电价](/home-assistant/actions/green_planet_energy.get_prices/)：从 Green Planet Energy 获取即将到来的 15 分钟电价时段。
