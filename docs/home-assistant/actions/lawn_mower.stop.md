---
title: 停止割草机
action: lawn_mower.stop
domain: lawn_mower
description: 停止割草机当前的任务。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - lawn_mower.pause
  - lawn_mower.dock
  - lawn_mower.start_mowing
search: false
---

# 停止割草机

使用此动作停止机器人割草机并取消其当前任务。割草机会停留在原地并进入空闲状态：它不会返回充电座，下次启动时将开始全新的任务，而不是恢复之前的任务。

这与暂停不同，暂停会保留任务以便之后恢复；也与返回充电座不同，后者会让割草机回家。当你希望割草机立即停止时使用此动作，例如当小孩或宠物进入草坪时，或者当你想放弃当前任务、稍后重新开始时。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中停止割草机：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的设备。在 **By target** 下（参见[目标](#targets)），选择你要停止的割草机。
6. 在该目标显示的动作中，选择 **Stop lawn mower**。
7. 选择 **Save**。

### 界面中的选项

此动作除了目标之外没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `lawn_mower.stop`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: lawn_mower.stop
  target:
    entity_id: lawn_mower.backyard
```

</details>

这将停止 `lawn_mower.backyard` 并取消其当前任务。

### YAML 中的选项

此动作除了目标之外没有其他 YAML 选项。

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

## 了解更多

- 此动作仅支持支持停止功能的割草机。
- 停止后，割草机会报告空闲状态。使用 [Lawn mower became idle](/home-assistant/triggers/lawn_mower.became_idle/) 触发器对其做出反应，例如在一段时间后让割草机回家。
- 若要让割草机返回充电站，请使用 [Return lawn mower to dock](/home-assistant/actions/lawn_mower.dock/) 动作。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：检测到草坪上有人时停止割草机

一旦有人或宠物在草坪上就停止割草机，这样即使他们离开后割草机也不会自行恢复任务。

- **触发器**：状态改变
  - **实体**：草坪运动传感器
  - **To**：Detected
- **动作**：Stop lawn mower
  - **目标**：后院割草机

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Stop the mower when someone is on the lawn"
    triggers:
      - trigger: state
        entity_id: binary_sensor.lawn_motion
        to: "on"
    actions:
      - action: lawn_mower.stop
        target:
          entity_id: lawn_mower.backyard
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



- [暂停割草机](/home-assistant/actions/lawn_mower.pause/)：暂停割草机当前的任务。




- [让割草机返回充电座](/home-assistant/actions/lawn_mower.dock/)：让割草机返回其充电座。




- [启动割草机](/home-assistant/actions/lawn_mower.start_mowing/)：启动或恢复割草机的割草任务。
