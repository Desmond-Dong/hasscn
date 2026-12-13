---
title: 设置生活热水覆盖
action: evohome.set_dhw_override
domain: evohome
description: 覆盖生活热水的状态，可以无限期覆盖，也可以在设定的时间内覆盖。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - evohome.set_zone_override
  - evohome.set_system_mode
search: false
---

# 设置生活热水覆盖

使用此操作可以覆盖 <abbr title="domestic hot water">DHW</abbr>（生活热水）控制器的计划状态，例如立即加热热水，而不用等待下一个计划时段。覆盖可以是无限期的，也可以运行一段设定的时间，之后控制器将恢复遵循其计划。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中覆盖热水状态：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要覆盖的热水控制器。
6. 在该目标显示的动作中，在 **Honeywell Total Connect Comfort (Europe)** 下，选择 **Set DHW override**。
7. 设置 **State**，以及可选的 **Duration**。
8. 选择 **Save**。

### 用户界面中的选项

- **`State`**：打开热水以加热至设定点，或关闭。
- **`Duration`**（可选）：覆盖持续多长时间后控制器恢复其计划。如果留空，覆盖为无限期。如果设置为零，覆盖将持续到下一个计划的状态变更。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作写作 `evohome.set_dhw_override`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: evohome.set_dhw_override
  target:
    entity_id: water_heater.dhw_controller
  data:
    state: true
    duration: "02:00"
```

</details>

这会加热热水两个小时，然后让控制器恢复其计划。

### YAML 中的选项

- **`state`**（`boolean`，必需，默认 `false`）：打开热水（`true`）以加热至设定点，或关闭 （`false`）。
- **`duration`**（`time`，可选）：覆盖持续多长时间后控制器恢复其计划，最长 24 小时。如果省略，覆盖为无限期。如果设置 为零，覆盖将持续到下一个计划的状态变更。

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

## 了解更多

- 将时长留空可获得永久覆盖，直到您手动更改为止。设置时长可获得临时覆盖，它会自动恢复。
- 时长为零是一种特殊情况：覆盖仅持续到下一个计划的状态变更。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在低谷电价开始时加热热水

当您的低谷电价时段开始时，将热水覆盖为开启两小时，以便在电价较低时加热。

- **Trigger**: State changed
  - **Entity**: Off peak tariff sensor
  - **To**: On
- **Action**: Honeywell Total Connect Comfort (Europe): Set DHW override
  - **Target**: Dhw controller water heater
  - **State**: On
  - **Duration**: `02:00`

<details>
<summary>低谷时段加热热水的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Heat water during off-peak hours"
  triggers:
    - trigger: state
      entity_id: binary_sensor.off_peak_tariff
      to: "on"
  actions:
    - action: evohome.set_dhw_override
      target:
        entity_id: water_heater.dhw_controller
      data:
        state: true
        duration: "02:00"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [设置区域覆盖](/home-assistant/actions/evohome.set_zone_override/)：覆盖供暖区域的设定温度，可以无限期持续，也可以持续一段设定的时间。




- [设置系统模式](/home-assistant/actions/evohome.set_system_mode/)：设置 Evohome 系统模式，可以无限期生效，也可以设定一段时间，到期后自动恢复为 Auto。
