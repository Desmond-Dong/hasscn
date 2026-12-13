---
title: 覆盖计划工作区域
action: husqvarna_automower.override_schedule_work_area
domain: husqvarna_automower
description: 让割草机在指定的工作区域内按给定持续时间割草，覆盖所有计划。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - husqvarna_automower.override_schedule
search: false
---

# 覆盖计划工作区域

**Husqvarna Automower：覆盖计划工作区域**动作可让你的割草机在设定的持续时间内对特定工作区域进行割草，并在该时间段内覆盖其所有已配置的计划。

当你希望让割草机专注于花园的某一部分时，这会很方便，例如在烧烤前只修剪前院草坪。持续时间可介于 1 分钟到 42 天之间。此动作仅在支持工作区域的割草机上可用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中覆盖某个工作区域的计划：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器。它们在其他内容调用它们时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择你想要控制的对象。在**按目标**下（参见[目标](#targets)），选择你想要控制的割草机。
6. 从为该目标显示的动作中，在 **Husqvarna Automower** 下，选择**覆盖计划工作区域**。
7. 设置**持续时间**和**工作区域 ID**。
8. 选择**保存**。

你可以在割草机的**工作区域**传感器上找到工作区域 ID。

![工作区域传感器](/home-assistant/images/integrations/husqvarna_automower/work_area_sensor.png)

### 界面中的选项

- **`Duration`**（必需）：覆盖应持续多长时间。最短 1 分钟，最长 42 天。
- **`Work area ID`**（必需）：割草机应割草的工作区域。你可以在**工作区域**传感器上找到它。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `husqvarna_automower.override_schedule_work_area`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: husqvarna_automower.override_schedule_work_area
  target:
    entity_id: lawn_mower.garden
  data:
    duration:
      days: 1
      hours: 12
      minutes: 30
    work_area_id: 123456
```

</details>

这会让 `lawn_mower.garden` 在工作区域 `123456` 割草一天、12 小时 30 分钟，并在该时间段内忽略其计划。

### YAML 中的选项

- **`duration`**（`time`，必需）：覆盖应持续多长时间。接受带有 `days`、`hours`、`minutes` 和 `seconds` 键的 Home Assistant 持续时间对象，或类似 "00:15:00" 的 ISO 8601 持续时间字符串。 最短 1 分钟，最长 42 天。
- **`work_area_id`**（`integer`，必需）：割草机应割草的工作区域。你可以在**工作区域**传感器上找到它。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 lawn_mower 实体 运行动作。

- **实体**：一个特定的 lawn_mower 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 lawn_mower 实体。
- **区域**：某个房间或区域中的所有 lawn_mower 实体。
- **楼层**：某个楼层上的所有 lawn_mower 实体。
- **标签**：共享某个标签的所有 lawn_mower 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 lawn_mower 实体。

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



- [覆盖计划](/home-assistant/actions/husqvarna_automower.override_schedule/)：让割草机在指定时长内进行割草或停靠，覆盖所有计划。
