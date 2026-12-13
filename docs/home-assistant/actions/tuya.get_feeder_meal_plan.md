---
title: 获取喂食器喂食计划数据
action: tuya.get_feeder_meal_plan
domain: tuya
response: required
description: 从 Tuya 宠物喂食器中检索喂食计划。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - tuya.set_feeder_meal_plan
search: false
---

# 获取喂食器喂食计划数据

使用此动作读取 Tuya 宠物喂食器的喂食计划。一个常见用途是在修改之前先查看当前计划，以便在现有计划的基础上构建新的计划。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取喂食器喂食计划：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Tuya: Get feeder meal plan data**。
6. 将 **Device** 设置为您想要读取的 Tuya 喂食器。
7. 选择 **Save**。

### 用户界面中的选项

- **`Device`**：要从中读取喂食计划的 Tuya 喂食器。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `tuya.get_feeder_meal_plan`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tuya.get_feeder_meal_plan
  data:
    device_id: 1234567890abcdef1234567890abcdef
  response_variable: feeder_plan
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要从中读取喂食计划的 Tuya 喂食器。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作在 `meal_plan` 字段中返回喂食器的喂食计划。喂食计划是一个定时喂食列表，每项包含以下内容：

- `days`：喂食执行的星期几。
- `time`：喂食执行的时间，格式为 `HH:MM`。
- `portion`：出粮的分量。
- `enabled`：该定时喂食是否处于启用状态。

## 注意事项

- 只有支持喂食计划的 Tuya 喂食器才能使用此动作。对于其他设备，此动作会报告不支持喂食计划。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [设置喂食器喂食计划数据](/home-assistant/actions/tuya.set_feeder_meal_plan/)：设置涂鸦（Tuya）宠物喂食器上的喂食计划。
