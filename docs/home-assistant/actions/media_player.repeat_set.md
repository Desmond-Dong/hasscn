---
title: 设置媒体播放器重复播放
action: media_player.repeat_set
domain: media_player
description: 设置媒体播放器的重复播放模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - media_player.shuffle_set
  - media_player.media_next_track
  - media_player.media_previous_track
search: false
---

# 设置媒体播放器重复播放

使用此动作设置媒体播放器的重复播放模式，例如重复播放单曲或整个播放列表。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置重复播放模式：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的媒体播放器。
6. 在该目标显示的动作中，选择 **设置媒体播放器重复播放**。
7. 设置您想要应用的 **重复播放模式**。
8. 选择 **保存**。

### 用户界面中的选项

- **`Repeat mode`**：要设置的重复播放模式，可以是 off（关闭）、all（循环整个队列）或 one（循环当前曲目）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `media_player.repeat_set`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: media_player.repeat_set
  target:
    entity_id: media_player.living_room
  data:
    repeat: all
```

</details>

这会循环播放 `media_player.living_room` 上的整个队列。

### YAML 中的选项

- **`repeat`**（`string`，必需）：要设置的重复播放模式，可以是 off（关闭）、all（循环整个队列）或 one（循环当前曲目）。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 media_player 实体 运行动作。

- **实体**：一个特定的 media_player 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 media_player 实体。
- **区域**：某个房间或区域中的所有 media_player 实体。
- **楼层**：某个楼层上的所有 media_player 实体。
- **标签**：共享某个标签的所有 media_player 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 media_player 实体。

## 了解更多

- 重复播放模式可以是 `off`（关闭）、`all`（循环整个队列）或 `one`（循环当前曲目）。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：锻炼期间循环播放播放列表

当触发器触发时，将媒体播放器设置为重复播放，例如在锻炼期间保持音乐持续播放。

- **触发器**：状态改变
  - **实体**：锻炼辅助元素
  - **到**：开启
- **动作**：设置媒体播放器重复播放
  - **目标**：健身房音箱
  - **重复播放模式**：all

<details>
<summary>显示示例 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Loop a playlist during a workout"
    triggers:
      - trigger: state
        entity_id: input_boolean.workout
        to: "on"
    actions:
      - action: media_player.repeat_set
        target:
          entity_id: media_player.gym
        data:
          repeat: all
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



- [设置媒体播放器随机播放](/home-assistant/actions/media_player.shuffle_set/)：在媒体播放器上启用或禁用随机播放模式。




- [下一曲目](/home-assistant/actions/media_player.media_next_track/)：选择媒体播放器上的下一曲目。




- [上一曲](/home-assistant/actions/media_player.media_previous_track/)：选择媒体播放器上的上一曲。
