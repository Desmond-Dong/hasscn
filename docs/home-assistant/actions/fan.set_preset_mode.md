---
title: 设置风扇预设模式
action: fan.set_preset_mode
domain: fan
description: 设置风扇的预设模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - fan.turn_on
  - fan.set_percentage
search: false
---

# 设置风扇预设模式

当您的风扇提供诸如低、中、高、睡眠或自动等命名模式时，**设置风扇预设模式**动作（action）非常有用。当您想在这些内置模式之间切换，而不是设置原始的速度百分比时，可以使用它。

可用的预设模式来自提供风扇实体（entity）的集成（integration）。例如，ESPHome 的 [Speed Fan](https://esphome.io/components/fan/speed/) 组件默认提供 **Low**、**Medium** 和 **High** 预设。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化（automation）或脚本（script）中使用此动作：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建自动化，请在 **当** 部分添加触发器（trigger）。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的风扇。您也可以选择一个区域（area）、楼层、设备（device）或标签。
6. 在该目标显示的动作中，选择 **设置风扇预设模式**。
7. 在 **预设模式** 下，选择您想要使用的模式。
8. 选择 **保存**。

### 用户界面中的选项

- **`Preset mode`**（必需）：要应用于所选风扇的预设模式。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `fan.set_preset_mode`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: fan.set_preset_mode
  target:
    entity_id: fan.bedroom
  data:
    preset_mode: "sleep"
```

</details>

这会将 `fan.bedroom` 设置为 `sleep` 预设模式。

### YAML 中的选项

- **`preset_mode`**（`string`，必需）：要应用于所选风扇的预设模式。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 fan 实体 运行动作。

- **实体**：一个特定的 fan 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 fan 实体。
- **区域**：某个房间或区域中的所有 fan 实体。
- **楼层**：某个楼层上的所有 fan 实体。
- **标签**：共享某个标签的所有 fan 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 fan 实体。

## 谨记

- 此动作仅适用于支持预设模式的风扇。
- 可用的预设模式来自风扇集成，因此名称因设备而异。
- 要设置百分比而不是命名模式，请使用[设置风扇速度](/home-assistant/actions/fan.set_percentage/)。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：夜间将卧室风扇设置为低速

如果您的卧室风扇使用 ESPHome Speed Fan 预设，您可以在就寝时自动将其切换为 **Low**，以获得更安静的风量。

- **触发器**：时间：22:30
- **动作**：设置风扇预设模式
  - **目标**：卧室风扇
  - **预设模式**：`low`

<details>
<summary>就寝低速预设的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Bedroom fan low preset"
  triggers:
    - trigger: time
      at: "22:30:00"
  actions:
    - action: fan.set_preset_mode
      target:
        entity_id: fan.bedroom
      data:
        preset_mode: "low"
```

</details>

</details>

### 自动化：到家时将客厅风扇设置为高速

在温暖的日子到家时，您可以将 ESPHome Speed Fan 切换为 **High**，立即获得更强的风量。

- **触发器**：进入地理位置区域（zone）
  - **目标**：Alex
  - **地理位置区域**：Home
- **动作**：设置风扇预设模式
  - **目标**：客厅风扇
  - **预设模式**：high

<details>
<summary>到家高速预设的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Living room fan high preset on arrival"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.alex
      options:
        zone: zone.home
  actions:
    - action: fan.set_preset_mode
      target:
        entity_id: fan.living_room
      data:
        preset_mode: "high"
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



- [打开风扇](/home-assistant/actions/fan.turn_on/)：打开风扇。可以同时设置风速或预设模式。




- [设置风扇转速](/home-assistant/actions/fan.set_percentage/)：设置风扇的转速。
