---
title: 通过遥控器打开
action: remote.turn_on
domain: remote
description: 通过遥控器实体发送打开命令。部分遥控器还可以启动特定的活动。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - remote.turn_off
  - remote.toggle
  - remote.send_command
search: false
---

# 通过遥控器打开

**通过遥控器打开**（Turn on via remote）动作通过遥控器实体发送打开命令。当自动化或脚本需要打开由遥控器控制的设备（如电视、功放或媒体系统）时，可以使用此动作。

部分遥控器集成支持活动。如果支持，你还可以选择要启动的已保存活动。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中打开某个设备：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create** 新建一个。
3. 如果你在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的设备。在 **By target** 下（参见[目标](#targets)），选择应发送命令的遥控器实体、设备、区域、楼层或标签。
6. 在该目标显示的动作中，选择 **Turn on via remote**。
7. _可选_：在 **Activity** 中输入要启动的活动。此字段仅对支持活动的遥控器实体可用。
8. 选择 **Save**。

### 用户界面中的选项

- **`Activity`**（可选）：要启动的活动 ID 或活动名称。此选项仅对支持活动的遥控器实体可用。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `remote.turn_on`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: remote.turn_on
  target:
    entity_id: remote.living_room
```

</details>

这会通过 `remote.living_room` 发送打开命令。

### YAML 中的选项

- **`activity`**（`string`，可选）：要启动的活动 ID 或活动名称。此选项仅对支持活动的遥控器实体有效。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 remote 实体 运行动作。

- **实体**：一个特定的 remote 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 remote 实体。
- **区域**：某个房间或区域中的所有 remote 实体。
- **楼层**：某个楼层上的所有 remote 实体。
- **标签**：共享某个标签的所有 remote 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 remote 实体。

## 了解更多

- 此动作以遥控器实体为目标。
- 仅当所选遥控器支持活动时，才会显示 **Activity** 选项。
- 如果遥控器不可用，Home Assistant 将无法发送命令。
- 要关闭遥控器，请使用[通过遥控器关闭](/home-assistant/actions/remote.turn_off/)。要使用一个动作在开和关之间切换，请使用[通过遥控器切换](/home-assistant/actions/remote.toggle/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：日落时启动已保存的活动

在日落时，在支持活动的遥控器上启动已保存的晚间活动。

- **触发器**：日落
- **动作**：Turn on via remote
  - **目标**：客厅遥控器
  - **活动**：Evening TV

<details>
<summary>启动晚间活动的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Start evening TV activity at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: remote.turn_on
      target:
        entity_id: remote.living_room
      data:
        activity: "Evening TV"
```

</details>

</details>

### 自动化：有人到家时打开媒体系统

当某人在天黑后到家时，打开客厅遥控器。

- **触发器**：状态改变
  - **实体**：Paulus（`person.paulus`）
  - **变为**：Home
- **条件**：太阳已落山
- **动作**：Turn on via remote
  - **目标**：客厅遥控器

<details>
<summary>到家后打开遥控器的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on living room remote after arrival"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: home
  conditions:
    - condition: sun.is_set
  actions:
    - action: remote.turn_on
      target:
        entity_id: remote.living_room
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



- [通过遥控器关闭](/home-assistant/actions/remote.turn_off/)：通过遥控器实体发送关闭命令。




- [通过遥控器切换](/home-assistant/actions/remote.toggle/)：通过遥控器实体发送切换命令。




- [发送遥控器命令](/home-assistant/actions/remote.send_command/)：通过遥控器实体发送一条或多条命令。
