---
title: 设置喂食器喂食计划数据
action: tuya.set_feeder_meal_plan
domain: tuya
description: 设置涂鸦（Tuya）宠物喂食器上的喂食计划。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - tuya.get_feeder_meal_plan
search: false
---

# 设置喂食器喂食计划数据

使用此动作设置涂鸦（Tuya）宠物喂食器上的喂食计划。你需要提供一个或多个定时喂食，每个喂食包含星期几、时间、份量以及是否启用。一个常见用途是通过自动化调整喂食时间和份量，例如在周末稍微提前喂食。

你提供的喂食计划会替换喂食器当前的计划，因此请包含你想要保留的每一次喂食。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中设置喂食器喂食计划：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Tuya: Set feeder meal plan data**。
6. 将 **设备** 设置为你想要管理的涂鸦喂食器。
7. 在 **喂食计划** 下，添加一个或多个喂食，每个喂食包含其星期几、时间、份量以及是否启用。
8. 选择 **保存**。

### 界面中的选项

- **`Device`**：要设置喂食计划的涂鸦喂食器。
- **`Meal plan`**：一个或多个定时喂食。对于每个喂食，设置星期几、时间、份量以及是否启用。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `tuya.set_feeder_meal_plan`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tuya.set_feeder_meal_plan
  data:
    device_id: 1234567890abcdef1234567890abcdef
    meal_plan:
      - days:
          - monday
          - tuesday
          - wednesday
          - thursday
          - friday
        time: "08:00"
        portion: 2
        enabled: true
      - days:
          - saturday
          - sunday
        time: "09:30"
        portion: 3
        enabled: true
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要设置喂食计划的涂鸦喂食器。
- **`meal_plan`**（`list`，必需）：要应用到喂食器的定时喂食列表。

`meal_plan` 列表中的每个喂食接受以下内容：

- `days`（可选，列表）：喂食运行的星期几，使用小写，例如 `monday`。省略则每天运行。
- `time`（必填，字符串）：喂食运行的时间，格式为 `HH:MM`。请始终给此值加引号，以便将其读取为文本。
- `portion`（必填，整数）：要出粮的份量。
- `enabled`（必填，布尔值）：该定时喂食是否处于活动状态。

## 注意事项

- 你设置的喂食计划会替换喂食器当前的计划。请包含你想要保留的每一次喂食，而不仅仅是你正在更改的那些。
- 要先读取当前计划，请使用 [获取喂食器喂食计划数据](/home-assistant/actions/tuya.get_feeder_meal_plan/) 动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [获取喂食器喂食计划数据](/home-assistant/actions/tuya.get_feeder_meal_plan/)：从 Tuya 宠物喂食器中检索喂食计划。
