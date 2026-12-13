---
title: 设置计划
action: eurotronic_cometblue.set_schedule
domain: eurotronic_cometblue
description: 将计划推送到温控器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
since: 2026.7
related_actions:
  - eurotronic_cometblue.get_schedule
search: false
---

# 设置计划

**Eurotronic Comet Blue: Set schedule** 动作会将新的计划推送到 Eurotronic Comet Blue 温控器。

在计划生效的时间段内，设备会自动尝试达到**舒适（Comfort）**预设温度。
在非生效时间段，则使用**节能（Eco）**预设。

您可以为每天设置最多四个时间段。如果省略某一天，那天的计划将保持不变。如果为某天发送空列表，那天的计划将被清除。

时间段不能重叠。设备支持 10 分钟的间隔，因此其他时间会向下取整到之前的 10 分钟刻度。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中推送设备计划：

1. 进入 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Eurotronic Comet Blue: Set schedule**。
6. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择一个或多个温控器。
7. 为每一天设置所需的计划。
8. 选择**保存**。

### 用户界面中的选项

对于每一天，通过输入开始时间和结束时间来添加一个或多个供暖时段。

- **`Monday`**：周一的供暖时间段。最多可设置 4 个供暖时间。
- **`Tuesday`**：周二的供暖时间段。最多可设置 4 个供暖时间。
- **`Wednesday`**：周三的供暖时间段。最多可设置 4 个供暖时间。
- **`Thursday`**：周四的供暖时间段。最多可设置 4 个供暖时间。
- **`Friday`**：周五的供暖时间段。最多可设置 4 个供暖时间。
- **`Saturday`**：周六的供暖时间段。最多可设置 4 个供暖时间。
- **`Sunday`**：周日的供暖时间段。最多可设置 4 个供暖时间。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `eurotronic_cometblue.set_schedule`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: eurotronic_cometblue.set_schedule
  target:
    entity_id: climate.kitchen
  data:
    monday:
      - from: "05:00"
        to: "07:00"
      - from: "16:00"
        to: "23:30"
```

</details>

这会更新 `climate.kitchen` 周一的计划。
该气候实体（climate entity）将在凌晨 5:00 到早上 7:00 之间，以及下午 4:00 到晚上 11:30 之间使用**舒适（Comfort）**预设。
由于未定义其他日期，它们的计划不会更改。

### YAML 中的选项

- **`monday`**（`list`，可选）：周一的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
- **`tuesday`**（`list`，可选）：周二的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
- **`wednesday`**（`list`，可选）：周三的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
- **`thursday`**（`list`，可选）：周四的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
- **`friday`**（`list`，可选）：周五的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
- **`saturday`**（`list`，可选）：周六的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
- **`sunday`**（`list`，可选）：周日的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。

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



- [获取时间表](/home-assistant/actions/eurotronic_cometblue.get_schedule/)：检索一个或多个设备已配置的供暖时间段。
