---
title: 获取预警
action: environment_canada.get_alerts
domain: environment_canada
response: required
description: 获取某个 Environment Canada 位置的当前天气预警。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - environment_canada.get_forecasts
  - environment_canada.get_precipitation_forecast
  - environment_canada.set_radar_type
search: false
---

# 获取预警

使用此动作可获取你某个 Environment Canada 位置的当前天气预警，例如警告、监视、建议、声明和结束通知。

例如，你可以使用返回结果发送包含当前警告详细信息的通知。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取预警：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在受到其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Environment Canada: Get alerts**。
6. 选择要获取预警的 **Environment Canada 服务**。
7. 在 **响应变量** 字段中，输入用于存储数据的名称，例如 `alerts`。
8. 选择 **保存**。

此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。

### 界面中的选项

- **`Environment Canada service`**（必需）：要获取预警的 Environment Canada 位置。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `environment_canada.get_alerts`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: environment_canada.get_alerts
  data:
    config_entry_id: 1b4ba1c4d8f5e3a29c6e7d2f0a3b8c91
  response_variable: alerts
```

</details>

这会将所选位置的当前预警存储在 `alerts` 中。

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要获取预警的 Environment Canada 位置。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应是一个以预警类别为键的映射。每个类别包含该类别当前处于活动状态的预警列表：

- `warnings`：活动中的警告。
- `watches`：活动中的监视。
- `advisories`：活动中的建议。
- `statements`：活动中的声明。
- `endings`：最近结束的预警。

没有活动预警的类别包含空列表。每个预警项通过 `title`、`date`、`alert_colour_level` 和 `expiry_time` 等字段描述该预警。

```yaml
warnings:
  - title: Snowfall warning in effect
    date: "2024-01-01T12:00:00+00:00"
    alert_colour_level: red
    expiry_time: "2024-01-02T00:00:00+00:00"
watches: []
advisories: []
statements: []
endings: []
```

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



- [获取天气预报](/home-assistant/actions/environment_canada.get_forecasts/)：从 Environment Canada 获取原始的每日和每小时天气预报数据。




- [获取降水预报](/home-assistant/actions/environment_canada.get_precipitation_forecast/)：检索某个 Environment Canada 位置的降水预报序列。




- [设置雷达类型](/home-assistant/actions/environment_canada.set_radar_type/)：设置 Environment Canada 雷达摄像头显示的雷达图像类型。
