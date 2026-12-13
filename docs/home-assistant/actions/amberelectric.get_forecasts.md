---
title: 获取价格预测
action: amberelectric.get_forecasts
domain: amberelectric
response: required
description: 从 Amber Electric 获取某个站点和通道的价格预测。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 获取价格预测

使用此动作从 Amber Electric 获取您某个通道的价格预测，例如一般用电、受控负载或上网馈电。

例如，您可以使用结果在最便宜的预测时段启动电器。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取价格预测：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Amber Electric: Get price forecasts**。
6. 选择站点的 **Config entry** 以及要获取的 **Channel type**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Config entry`**（必需）：要获取价格预测的 Amber Electric 站点。
- **`Channel type`**（必需）：要获取价格预测的通道。可选 general、controlled load 或 feed-in。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `amberelectric.get_forecasts`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: amberelectric.get_forecasts
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    channel_type: general
  response_variable: forecasts
```

</details>

这将获取 general 通道的价格预测。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要获取价格预测的 Amber Electric 站点。
- **`channel_type`**（`string`，必需）：要获取价格预测的通道。可选 general、controlled_load 或 feed_in。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含一个 `forecasts` 列表。每个预测时段包含以下字段：

- `duration`：时段的长度（分钟）。
- `date`：时段的日期。
- `nem_date`：以国家电力市场（NEM）时间表示的时段结束时间。
- `per_kwh`：预测价格（美元/千瓦时）。
- `spot_per_kwh`：批发现货价格（美元/千瓦时）。
- `start_time`：时段的开始时间。
- `end_time`：时段的结束时间。
- `renewables`：该时段电网中可再生能源的百分比。
- `spike_status`：该时段是否预测到价格飙升。
- `descriptor`：价格的描述，例如 `low`、`neutral` 或 `high`。

响应的简化示例如下：

```yaml
forecasts:
  - duration: 30
    date: "2024-01-01"
    nem_date: "2024-01-01T12:30:00+10:00"
    per_kwh: 0.08
    spot_per_kwh: 0.04
    start_time: "2024-01-01T12:00:00+10:00"
    end_time: "2024-01-01T12:30:00+10:00"
    renewables: 45
    spike_status: "none"
    descriptor: "low"
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
