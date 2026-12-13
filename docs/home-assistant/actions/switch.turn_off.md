---
title: 关闭开关
action: switch.turn_off
domain: switch
description: 关闭一个开关。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - switch.turn_on
  - switch.toggle
search: false
---

# 关闭开关

使用此动作可以关闭开关。开关实体表示具有简单开和关状态的事物，例如智能插头、墙壁插座、继电器，或者设备上可以启用和禁用的某项功能。

如果开关已经处于关闭状态，运行此动作不会产生任何变化。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中关闭开关：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要关闭的开关。您也可以选择一个区域、楼层、设备或标签。
6. 从该目标显示的动作中，选择 **Turn off switch**。
7. 选择 **Save**。

### UI 中的选项

除了目标之外，此动作没有其他附加选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `switch.turn_off`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: switch.turn_off
  target:
    entity_id: switch.coffee_machine
```

</details>

这会关闭 `switch.coffee_machine` 实体。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 switch 实体 运行动作。

- **实体**：一个特定的 switch 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 switch 实体。
- **区域**：某个房间或区域中的所有 switch 实体。
- **楼层**：某个楼层上的所有 switch 实体。
- **标签**：共享某个标签的所有 switch 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 switch 实体。

## 了解更多

- 关闭智能插头会切断其上所插设备的电源。对于需要正常关机的设备（例如计算机），请牢记这一点。
- 某些设备会将其设置以开关的形式呈现。关闭此类开关会禁用设备上的相应设置。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：离开时关闭加热毛巾架

当您离开家时关闭毛巾架，这样它就不会整天开着。

- **触发器**：离开地理位置区域
  - **目标**：Paulus
  - **地理位置区域**：Home
- **动作**：关闭开关
  - **目标**：加热毛巾架

<details>
<summary>查看 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Switch off the towel rail when you leave"
    triggers:
      - trigger: zone.left
        target:
          entity_id: person.paulus
        options:
          zone: zone.home
    actions:
      - action: switch.turn_off
        target:
          entity_id: switch.heated_towel_rail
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



- [打开开关](/home-assistant/actions/switch.turn_on/)：打开一个开关。




- [切换开关](/home-assistant/actions/switch.toggle/)：将开关在开和关之间切换。
