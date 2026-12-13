---
title: 序列效果
action: tplink.sequence_effect
domain: tplink
description: 在 TP-Link 灯带上设置序列灯光效果。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - tplink.random_effect
search: false
---

# 序列效果

**TP-Link Smart Home：序列效果**动作会在 TP-Link 灯带上播放重复的颜色序列。与随机效果不同，您可以定义确切的颜色及其出现顺序，灯光会按顺序依次切换这些颜色。

此效果适用于支持灯光效果的设备，例如灯泡和灯带，但 [Kasa 灯泡](/home-assistant/integrations/tplink/#no-light-effects-on-kasa-bulbs)除外。颜色以 HSV 序列表示，每个值依次为色调、饱和度和亮度。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中播放序列效果：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的设备。在**按目标**下（参见[目标](#targets)），选择您要控制的灯带。
6. 在该目标显示的动作中，在 **TP-Link Smart Home** 下，选择**序列效果**。
7. 设置您要使用的选项。
8. 选择**保存**。

### UI 中的选项

- **`Sequence`**（必需）：要依次切换的 HSV 序列列表，按顺序执行。最多 16 个条目。
- **`Segments`**（可选）：要应用该效果的区段列表。使用 `0` 表示所有区段。
- **`Brightness`**（可选）：初始亮度，范围为 1 到 100%。
- **`Duration`**（可选）：效果运行的时长，以毫秒为单位。使用 `0` 表示持续运行。
- **`Repetitions`**（可选）：序列重复的次数。使用 `0` 表示持续重复。
- **`Transition`**（可选）：颜色之间的过渡时间，以毫秒为单位。
- **`Spread`**（可选）：效果在区段之间扩散的速度。
- **`Direction`**（可选）：效果移动的方向，范围为 1 到 4。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `tplink.sequence_effect`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tplink.sequence_effect
  target:
    entity_id: light.strip
  data:
    sequence:
      - [340, 20, 50]
      - [20, 50, 50]
      - [0, 100, 50]
    segments: [0, 2, 4, 6, 8]
    brightness: 80
    transition: 2000
    spread: 1
    direction: 1
```

</details>

这会在 `light.strip` 上播放定义的颜色序列。

### YAML 中的选项

- **`sequence`**（`list`，必需）：要依次切换的 HSV 序列列表，按顺序执行。最多 16 个条目。
- **`segments`**（`list`，可选，默认 `0`）：要应用该效果的区段列表。使用 `0` 表示所有区段。
- **`brightness`**（`integer`，可选，默认 `100`）：初始亮度，范围为 1 到 100%。
- **`duration`**（`integer`，可选，默认 `0`）：效果运行的时长，以毫秒为单位，范围为 0 到 5000。使用 `0` 表示持续运行。
- **`repeat_times`**（`integer`，可选，默认 `0`）：序列重复的次数，范围为 0 到 10。使用 `0` 表示持续重复。
- **`transition`**（`integer`，可选，默认 `0`）：颜色之间的过渡时间，以毫秒为单位，范围为 0 到 6000。
- **`spread`**（`integer`，可选，默认 `0`）：效果在区段之间扩散的速度，范围为 0 到 16。
- **`direction`**（`integer`，可选，默认 `4`）：效果移动的方向，范围为 1 到 4。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 light 实体 运行动作。

- **实体**：一个特定的 light 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 light 实体。
- **区域**：某个房间或区域中的所有 light 实体。
- **楼层**：某个楼层上的所有 light 实体。
- **标签**：共享某个标签的所有 light 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 light 实体。

## 须知

- 灯光效果仅在支持的设备上可用，例如灯泡和灯带。Kasa 灯泡不支持这些效果。
- 颜色使用 HSV 序列，每个值依次为色调、饱和度和亮度。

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



- [随机效果](/home-assistant/actions/tplink.random_effect/)：在 TP-Link 灯带上设置随机灯光效果。
