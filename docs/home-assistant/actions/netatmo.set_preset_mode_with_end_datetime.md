---
title: 设置带结束日期和时间的预设模式
action: netatmo.set_preset_mode_with_end_datetime
domain: netatmo
description: 为 Netatmo 温控设备设置预设模式，直到所选的日期和时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - netatmo.set_schedule
  - netatmo.set_temperature_with_end_datetime
  - netatmo.set_temperature_with_time_period
  - netatmo.clear_temperature_setting
search: false
---

# 设置带结束日期和时间的预设模式

使用此动作可将 Netatmo 温控设备（climate device）置于预设模式，例如离家或防冻保护，直到您选择的日期和时间。到达该时刻后，设备将恢复其常规计划。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置带结束日期和时间的预设模式：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您要控制的 Netatmo 温控设备。
6. 在该目标显示的动作中，在 **Netatmo** 下，选择 **Set preset mode with end date & time**。
7. 设置 **Preset mode** 和 **End date & time**。
8. 选择 **Save**。

### 用户界面中的选项

- **`Preset mode`**：要设置的预设模式。可用的预设为 away 和 frost guard。
- **`End date & time`**：预设模式保持生效的截止日期和时间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `netatmo.set_preset_mode_with_end_datetime`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: netatmo.set_preset_mode_with_end_datetime
  target:
    entity_id: climate.living_room
  data:
    preset_mode: away
    end_datetime: "2025-04-20 05:04:20"
```

</details>

这会将 `climate.living_room` 设置为 away 预设，直到给定的日期和时间。

### YAML 中的选项

- **`preset_mode`**（`string`，必需）：要设置的预设模式。可用的预设为 `away` 和 `frost_guard`。
- **`end_datetime`**（`datetime`，必需）：预设模式保持生效的截止日期和时间。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Netatmo thermostat 运行动作。

- **实体**：一个特定的 Netatmo thermostat，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 Netatmo thermostat。
- **区域**：某个房间或区域中的所有 Netatmo thermostat。
- **楼层**：某个楼层上的所有 Netatmo thermostat。
- **标签**：共享某个标签的所有 Netatmo thermostat。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 Netatmo thermostat。

## 了解更多

- 当到达结束日期和时间时，温控设备将恢复其当前生效的计划。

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



- [设置供暖计划](/home-assistant/actions/netatmo.set_schedule/)：为 Netatmo 温控设备激活一个供暖计划。




- [设置带结束日期和时间的温度](/home-assistant/actions/netatmo.set_temperature_with_end_datetime/)：为 Netatmo 气候设备设置目标温度，持续到所选的日期和时间。




- [在指定时间段内设置温度](/home-assistant/actions/netatmo.set_temperature_with_time_period/)：为 Netatmo 气候设备设置一个在所选时间段内生效的目标温度。




- [清除温度设置](/home-assistant/actions/netatmo.clear_temperature_setting/)：清除 Netatmo 温控设备上的手动温度设置。
