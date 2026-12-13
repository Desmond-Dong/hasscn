---
title: 激活 Hue 场景
action: hue.activate_scene
domain: hue
description: 激活 Hue 场景，并可额外控制动态模式和亮度等选项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hue.hue_activate_scene
search: false
---

# 激活 Hue 场景

使用此动作激活 Hue 场景，相比标准场景动作提供更多控制。除了打开场景之外，你还可以启动其动态色彩调色板、设置该调色板的循环速度、调整亮度，以及选择灯光过渡所需的时间。一个常见用法是晚上启动缓慢的动态场景，早上切换到更明亮的静态场景。

此动作的目标是你要激活的 Hue 场景 实体。这些场景实体会根据你在 Hue 应用中设置的场景自动创建。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中激活 Hue 场景：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在其他对象调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 选择你要控制的内容。在 **按目标** 下（参见[目标](#targets)），选择你要激活的 Hue 场景。
6. 在该目标显示的动作中，在 **Philips Hue** 下选择 **激活 Hue 场景**。
7. 可选地，设置过渡、动态模式、速度和亮度。
8. 选择 **保存**。

### UI 中的选项

- **`Transition`**（可选）：灯光达到场景状态所需的过渡时间，以秒为单位。
- **`Dynamic`**（可选）：在场景支持的情况下，启动场景的动态色彩调色板。
- **`Speed`**（可选）：动态色彩调色板的循环速度。
- **`Brightness`**（可选）：应用于场景的亮度。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `hue.activate_scene`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hue.activate_scene
  target:
    entity_id: scene.living_room_energize
```

</details>

这会激活 `scene.living_room_energize` Hue 场景。

### YAML 中的选项

- **`transition`**（`integer`，可选）：灯光达到场景状态所需的过渡时间，以秒为单位。
- **`dynamic`**（`boolean`，可选，默认 `false`）：在场景支持的情况下，启动场景的动态色彩调色板。
- **`speed`**（`integer`，可选）：动态色彩调色板的循环速度，从 0 到 100。
- **`brightness`**（`integer`，可选）：应用于场景的亮度，从 1 到 255。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 scene 实体 运行动作。

- **实体**：一个特定的 scene 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 scene 实体。
- **区域**：某个房间或区域中的所有 scene 实体。
- **楼层**：某个楼层上的所有 scene 实体。
- **标签**：共享某个标签的所有 scene 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 scene 实体。

## 须知

- 动态模式和速度仅对支持动态色彩调色板的场景有效。
- 当你需要额外选项时使用此动作。如果只是要打开场景，标准的[场景动作](/home-assistant/integrations/scene/)就足够了。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [激活场景](/home-assistant/actions/hue.hue_activate_scene/)：通过 Hue 应用中存储的分组名称和场景名称来激活 Hue 场景。
