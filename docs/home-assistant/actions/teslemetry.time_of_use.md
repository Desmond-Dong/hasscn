---
title: 分时设置
action: teslemetry.time_of_use
domain: teslemetry
description: 更新 Tesla 能源站点的分时设置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - teslemetry.set_scheduled_charging
search: false
---

# 分时设置

**Teslemetry: 分时设置** 动作会更新 Tesla 能源站点（例如 [Powerwall](/home-assistant/integrations/powerwall/)）的分时电价。电价会告诉能源站点何时电价便宜、何时电价昂贵，从而决定何时从电网充电、何时从电池取电。

您可以用它让 Powerwall 与电力公司的定价保持同步，例如在费率变化时切换到季节性电价。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中更新分时设置：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Time of use settings**。
6. 选择要配置的 **Energy site**。
7. 输入电价 **Settings**。
8. 选择 **Save**。

### UI 中的选项

- **`Energy site`**：要配置的能源站点。
- **`Settings`**：分时电价设置。结构请参阅 [Tesla Fleet API 文档](https://developer.tesla.com/docs/fleet-api#time_of_use_settings)。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `teslemetry.time_of_use`。`tou_settings` 值是一个映射，其结构遵循 [Tesla Fleet API 文档](https://developer.tesla.com/docs/fleet-api#time_of_use_settings)。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要配置的能源站点的 ID。
- **`tou_settings`**（`map`，必需）：分时电价设置。结构请参阅 [Tesla Fleet API 文档](https://developer.tesla.com/docs/fleet-api#time_of_use_settings)。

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



- [设置预约充电](/home-assistant/actions/teslemetry.set_scheduled_charging/)：设置车辆应开始充电的时间。
