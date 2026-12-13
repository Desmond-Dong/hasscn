---
title: 校准
action: keymitt_ble.calibrate
domain: keymitt_ble
description: 设置 MicroBot Push 的推动深度、保持时长和模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 校准

使用此动作可校准 MicroBot Push。您可以设置推动臂伸出的距离、保持伸出的时长以及其运行模式。这些设置会存储在设备上，因此也适用于之后的按压操作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中校准 MicroBot Push：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Keymitt MicroBot Push: 校准**。
6. 在 **实体** 中，选择您要校准的 MicroBot Push 开关。
7. 设置 **深度**、**时长** 和 **模式**。
8. 选择 **保存**。

### UI 中的选项

- **`Depth`**（必需）：推动臂伸出的距离，以 0 到 100 的百分比表示。
- **`Duration`**（必需）：推动臂保持伸出的时长，以秒为单位，从 0 到 60。
- **`Mode`**（必需）：推动臂的运行模式：`normal` 伸出并收回推动臂，`invert` 先收回再伸出，`toggle` 在伸出和收回之间切换。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，请将此动作称为 `keymitt_ble.calibrate`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: keymitt_ble.calibrate
  target:
    entity_id: switch.microbot_push
  data:
    depth: 50
    duration: 1
    mode: normal
```

</details>

这会将 `switch.microbot_push` 实体校准为将推动臂伸出一半、保持一秒并以正常模式运行。

### YAML 中的选项

- **`depth`**（`integer`，必需）：推动臂伸出的距离，以 0 到 100 的百分比表示。
- **`duration`**（`integer`，必需）：推动臂保持伸出的时长，以秒为单位，从 0 到 60。
- **`mode`**（`string`，必需）：推动臂的运行模式：`normal` 伸出并收回推动臂， `invert` 先收回再伸出，`toggle` 在伸出 和收回之间切换。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 MicroBot Push switch 运行动作。

- **实体**：一个特定的 MicroBot Push switch，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 MicroBot Push switch。
- **区域**：某个房间或区域中的所有 MicroBot Push switch。
- **楼层**：某个楼层上的所有 MicroBot Push switch。
- **标签**：共享某个标签的所有 MicroBot Push switch。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 MicroBot Push switch。

在 UI 中，此动作有一个 **实体** 字段，而不是目标。在这里，您可以选择一个 MicroBot Push 开关。要将设备、区域、楼层或标签用作目标，请选择动作上的三点菜单 [mdi:dots-vertical]，然后选择 **在 YAML 中编辑**。

## 须知

- 动作运行后，推动臂会根据您设置的模式伸出或收回。模式和深度会立即体现出来，但时长不会。该设置仍会被存储，可以通过手动操作设备来确认。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
