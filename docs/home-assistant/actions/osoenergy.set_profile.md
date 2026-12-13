---
title: 设置热水器配置文件
action: osoenergy.set_profile
domain: osoenergy
description: 设置 OSO Energy 热水器的温度配置文件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - osoenergy.get_profile
search: false
---

# 设置热水器配置文件

使用此动作设置热水器的温度配置文件。您需要按照本地时间为一天中的每个小时设置目标温度。每个温度必须在 10 到 75 摄氏度之间。

您只需提供想要更改的小时。未提供的小时将保持其当前值。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置热水器配置文件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要设置的热水器。
6. 在该目标显示的动作中，在 **OSO Energy** 下，选择 **Set heater profile**。
7. 为每个想要更改的小时设置目标温度。
8. 选择 **Save**。

### UI 中的选项

- **`Hour 00`**（可选）：本地时间 00:00 的目标温度，单位为摄氏度。
- **`Hour 01`**（可选）：本地时间 01:00 的目标温度，单位为摄氏度。
- **`Hour 02`**（可选）：本地时间 02:00 的目标温度，单位为摄氏度。
- **`Hour 03`**（可选）：本地时间 03:00 的目标温度，单位为摄氏度。
- **`Hour 04`**（可选）：本地时间 04:00 的目标温度，单位为摄氏度。
- **`Hour 05`**（可选）：本地时间 05:00 的目标温度，单位为摄氏度。
- **`Hour 06`**（可选）：本地时间 06:00 的目标温度，单位为摄氏度。
- **`Hour 07`**（可选）：本地时间 07:00 的目标温度，单位为摄氏度。
- **`Hour 08`**（可选）：本地时间 08:00 的目标温度，单位为摄氏度。
- **`Hour 09`**（可选）：本地时间 09:00 的目标温度，单位为摄氏度。
- **`Hour 10`**（可选）：本地时间 10:00 的目标温度，单位为摄氏度。
- **`Hour 11`**（可选）：本地时间 11:00 的目标温度，单位为摄氏度。
- **`Hour 12`**（可选）：本地时间 12:00 的目标温度，单位为摄氏度。
- **`Hour 13`**（可选）：本地时间 13:00 的目标温度，单位为摄氏度。
- **`Hour 14`**（可选）：本地时间 14:00 的目标温度，单位为摄氏度。
- **`Hour 15`**（可选）：本地时间 15:00 的目标温度，单位为摄氏度。
- **`Hour 16`**（可选）：本地时间 16:00 的目标温度，单位为摄氏度。
- **`Hour 17`**（可选）：本地时间 17:00 的目标温度，单位为摄氏度。
- **`Hour 18`**（可选）：本地时间 18:00 的目标温度，单位为摄氏度。
- **`Hour 19`**（可选）：本地时间 19:00 的目标温度，单位为摄氏度。
- **`Hour 20`**（可选）：本地时间 20:00 的目标温度，单位为摄氏度。
- **`Hour 21`**（可选）：本地时间 21:00 的目标温度，单位为摄氏度。
- **`Hour 22`**（可选）：本地时间 22:00 的目标温度，单位为摄氏度。
- **`Hour 23`**（可选）：本地时间 23:00 的目标温度，单位为摄氏度。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `osoenergy.set_profile`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: osoenergy.set_profile
  target:
    entity_id: water_heater.heater
  data:
    hour_06: 75
    hour_07: 75
    hour_18: 60
```

</details>

这会在早晨设置较高的目标温度，在傍晚设置较低的目标温度。

### YAML 中的选项

- **`hour_00`**（`integer`，可选）：本地时间 00:00 的目标温度，单位为摄氏度。
- **`hour_01`**（`integer`，可选）：本地时间 01:00 的目标温度，单位为摄氏度。
- **`hour_02`**（`integer`，可选）：本地时间 02:00 的目标温度，单位为摄氏度。
- **`hour_03`**（`integer`，可选）：本地时间 03:00 的目标温度，单位为摄氏度。
- **`hour_04`**（`integer`，可选）：本地时间 04:00 的目标温度，单位为摄氏度。
- **`hour_05`**（`integer`，可选）：本地时间 05:00 的目标温度，单位为摄氏度。
- **`hour_06`**（`integer`，可选）：本地时间 06:00 的目标温度，单位为摄氏度。
- **`hour_07`**（`integer`，可选）：本地时间 07:00 的目标温度，单位为摄氏度。
- **`hour_08`**（`integer`，可选）：本地时间 08:00 的目标温度，单位为摄氏度。
- **`hour_09`**（`integer`，可选）：本地时间 09:00 的目标温度，单位为摄氏度。
- **`hour_10`**（`integer`，可选）：本地时间 10:00 的目标温度，单位为摄氏度。
- **`hour_11`**（`integer`，可选）：本地时间 11:00 的目标温度，单位为摄氏度。
- **`hour_12`**（`integer`，可选）：本地时间 12:00 的目标温度，单位为摄氏度。
- **`hour_13`**（`integer`，可选）：本地时间 13:00 的目标温度，单位为摄氏度。
- **`hour_14`**（`integer`，可选）：本地时间 14:00 的目标温度，单位为摄氏度。
- **`hour_15`**（`integer`，可选）：本地时间 15:00 的目标温度，单位为摄氏度。
- **`hour_16`**（`integer`，可选）：本地时间 16:00 的目标温度，单位为摄氏度。
- **`hour_17`**（`integer`，可选）：本地时间 17:00 的目标温度，单位为摄氏度。
- **`hour_18`**（`integer`，可选）：本地时间 18:00 的目标温度，单位为摄氏度。
- **`hour_19`**（`integer`，可选）：本地时间 19:00 的目标温度，单位为摄氏度。
- **`hour_20`**（`integer`，可选）：本地时间 20:00 的目标温度，单位为摄氏度。
- **`hour_21`**（`integer`，可选）：本地时间 21:00 的目标温度，单位为摄氏度。
- **`hour_22`**（`integer`，可选）：本地时间 22:00 的目标温度，单位为摄氏度。
- **`hour_23`**（`integer`，可选）：本地时间 23:00 的目标温度，单位为摄氏度。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 water_heater 实体 运行动作。

- **实体**：一个特定的 water_heater 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 water_heater 实体。
- **区域**：某个房间或区域中的所有 water_heater 实体。
- **楼层**：某个楼层上的所有 water_heater 实体。
- **标签**：共享某个标签的所有 water_heater 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 water_heater 实体。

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



- [获取热水器配置文件](/home-assistant/actions/osoenergy.get_profile/)：获取 OSO Energy 热水器的温度配置文件。
