---
title: 设置保持至指定时间
action: honeywell.set_hold_until
domain: honeywell
description: 在 Honeywell 恒温器上设置一个在指定时间结束的临时保持。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - climate.set_temperature
  - climate.set_preset_mode
search: false
---

# 设置保持至指定时间

**Honeywell Total Connect Comfort (US): Set hold until** 动作会在 Honeywell 恒温器上设置临时保持。该保持在您选择的时间点结束，随后恒温器会恢复其日程安排，无需 Home Assistant 再发送其他命令。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本设置临时保持：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在别的对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Honeywell Total Connect Comfort (US): Set hold until**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您的恒温器所在的区域。您也可以选择设备或特定实体。
7. 在 **Until** 下设置保持结束的时间，并可选设置 **Temperature**。
8. 选择 **保存**。

### 界面中的选项

- **`Until`**（必需）：保持结束的时间点，按恒温器的时钟。必须为整刻钟。
- **`Temperature`**（可选）：保持期间的目标温度，使用 Home Assistant 所设置的温度单位。若留空，恒温器会保持其当前目标温度。当恒温器处于自动模式时无法使用。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `honeywell.set_hold_until`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: honeywell.set_hold_until
  target:
    entity_id: climate.living_room
  data:
    until: "22:30:00"
    temperature: 70
```

</details>

此示例将客厅恒温器保持在 70 °F 直到 22:30。之后，恒温器会再次遵循其日程安排。该示例假定 Home Assistant 设置为华氏度。温度始终以 Home Assistant 所设置的单位给出，即使恒温器显示的是其他单位。

### YAML 中的选项

- **`until`**（`time`，必需）：保持结束的时间点，按恒温器的时钟，格式为 `HH:MM` 或 `HH:MM:SS`。必须为整刻钟。
- **`temperature`**（`float`，可选）：保持期间的目标温度，使用 Home Assistant 所设置的温度单位。 若省略，恒温器会保持其当前目标温度。当恒温器处于自动模式时无法使用。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 Honeywell thermostat 运行动作。

- **实体**：一个特定的 Honeywell thermostat，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 Honeywell thermostat。
- **区域**：某个房间或区域中的所有 Honeywell thermostat。
- **楼层**：某个楼层上的所有 Honeywell thermostat。
- **标签**：共享某个标签的所有 Honeywell thermostat。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 Honeywell thermostat。

## 须知

- 结束时间是恒温器时钟上的时间点，而不是持续时间，并且必须为整刻钟，例如 `22:15` 或 `22:30`。其他时间会被拒绝。
- 当恒温器关闭时，该动作会失败。
- 要在所选时间之前结束保持，请使用 `climate.set_preset_mode` 动作将恒温器的预设模式设置为 `none`。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：让房屋在傍晚更暖和

在傍晚早些时候调高温度，并让恒温器在就寝时间恢复其日程安排，无需第二个自动化来撤销。此示例中的温度为华氏度。

- **触发器**：时间，18:00
- **动作**：Honeywell Total Connect Comfort (US): Set hold until
  - **目标**：客厅恒温器
  - **Until**：`22:00`
  - **Temperature**：`70`

<details>
<summary>傍晚保持的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Hold a warmer temperature for the evening"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: honeywell.set_hold_until
      target:
        entity_id: climate.living_room
      data:
        until: "22:00:00"
        temperature: 70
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



- [设置恒温器目标温度](/home-assistant/actions/climate.set_temperature/)：设置温控设备的目标温度。




- [设置温控器预设模式](/home-assistant/actions/climate.set_preset_mode/)：设置温控设备（climate device）的预设模式。
