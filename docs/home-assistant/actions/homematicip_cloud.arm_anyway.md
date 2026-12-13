---
title: 强制布防
action: homematicip_cloud.arm_anyway
domain: homematicip_cloud
description: 即使传感器报告有问题，也会对 Homematic IP 警报系统进行布防。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - alarm_control_panel.alarm_arm_away
  - alarm_control_panel.alarm_arm_home
search: false
---

# 强制布防

**HomematicIP Cloud: Arm anyway** 动作会对因窗户打开或设备无法连接而拒绝布防的 Homematic IP 警报系统进行布防。阻止布防的传感器将保持不受监控。

该动作只会跳过上次拒绝布防时列出的传感器。如果还有其他传感器也在阻止布防，则不会进行布防，并在错误信息中列出这些传感器。再次运行该动作即可越过它们完成布防。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中对警报系统强制布防：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们会在被其他对象调用时运行。
4. 在 **然后执行** 部分中，选择 **添加动作**。
5. 在 **按目标** 下，选择 Homematic IP 接入点的警报控制面板。
6. 从该目标显示的动作中，选择 **HomematicIP Cloud: Arm anyway**。
7. 选择 **模式**。
8. 选择 **保存**。

### UI 中的选项

- **`Mode`**（必需）：对内部和外部区域布防（**Away**），或仅对外部区域布防（**Home**）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，请将此动作称为 `homematicip_cloud.arm_anyway`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homematicip_cloud.arm_anyway
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    mode: away
```

</details>

这会对警报系统的两个区域进行布防，并让上次尝试布防时阻止布防的传感器保持不受监控。

### YAML 中的选项

- **`mode`**（`string`，必需）：Arm the internal and external zone (`away`) or only the external one (`home`).

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 homematicip_cloud 实体 运行动作。

- **实体**：一个特定的 homematicip_cloud 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 homematicip_cloud 实体。
- **区域**：某个房间或区域中的所有 homematicip_cloud 实体。
- **楼层**：某个楼层上的所有 homematicip_cloud 实体。
- **标签**：共享某个标签的所有 homematicip_cloud 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 homematicip_cloud 实体。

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



- [警报离家布防](/home-assistant/actions/alarm_control_panel.alarm_arm_away/)：将警报控制面板设为离家布防模式。如果您的警报面板需要密码，可以选择提供密码。




- [在家布防警报](/home-assistant/actions/alarm_control_panel.alarm_arm_home/)：以在家模式布防警报控制面板。如果您的警报面板需要密码，可以选择提供密码。
