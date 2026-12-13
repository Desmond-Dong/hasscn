---
title: 设置度假/离家模式
action: eurotronic_cometblue.set_holiday
domain: eurotronic_cometblue
description: 在温控器上设置度假/离家模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.7
search: false
---

# 设置度假/离家模式

**Eurotronic Comet Blue: 设置度假/离家模式**动作可在 Eurotronic Comet Blue 温控器上启用度假模式。

在度假模式激活期间，温控器将使用您在此处设置的温度，而不再遵循其正常计划。

:::important
如果温控器处于度假模式，您将无法从 Home Assistant 控制它。要重置它，请长按温控器上的 `MENU` 按钮，直到其重置。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Eurotronic Comet Blue: 设置度假/离家模式**。
6. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择一个或多个温控器。
7. 设置**从**、**到**和**温度**。
8. 选择**保存**。

### 用户界面中的选项

- **`From`**（必需）：度假模式的开始日期和时间。必须是未来的时间。
- **`To`**（必需）：度假模式的结束日期和时间。
- **`Temperature`**（必需）：度假模式激活期间要保持的温度。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `eurotronic_cometblue.set_holiday`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: eurotronic_cometblue.set_holiday
  target:
    entity_id: climate.living_room_radiator
  data:
    from: "2026-12-24 17:00:00"
    to: "2026-12-31 23:30:00"
    temperature: 17
```

</details>

这会将 `climate.living_room_radiator` 从 12 月 24 日下午 5:00 到 12 月 31 日晚上 11:30 置于度假模式，并在此期间将温控器保持在 17°C。

### YAML 中的选项

- **`from`**（`datetime`，必需）：度假模式的开始日期和时间。必须是未来的时间。
- **`to`**（`datetime`，必需）：度假模式的结束日期和时间。
- **`temperature`**（`float`，必需）：度假模式激活期间要保持的温度。接受 8 到 28 之间的值。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Eurotronic Comet Blue thermostat 运行动作。

- **实体**：一个特定的 Eurotronic Comet Blue thermostat，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 Eurotronic Comet Blue thermostat。
- **区域**：某个房间或区域中的所有 Eurotronic Comet Blue thermostat。
- **楼层**：某个楼层上的所有 Eurotronic Comet Blue thermostat。
- **标签**：共享某个标签的所有 Eurotronic Comet Blue thermostat。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 Eurotronic Comet Blue thermostat。

## 温馨提示

- 在度假模式激活期间，温控器不会遵循其正常计划。
- 此动作的温度范围为 8°C 至 28°C，步长为 0.5°C。
- 要提前结束度假模式，您需要在温控器本身上进行重置。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
