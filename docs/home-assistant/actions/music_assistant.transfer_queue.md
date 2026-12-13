---
title: 转移播放队列
action: music_assistant.transfer_queue
domain: music_assistant
description: 将一个播放器的队列转移到另一个 Music Assistant 播放器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - music_assistant.play_media
  - music_assistant.get_queue
search: false
---

# 转移播放队列

使用此动作将一个播放器的队列移动到另一个 Music Assistant 播放器。结合人体存在传感器使用，可以让音乐跟随你在家里移动。

你选择的目标播放器是队列移动到的位置。**源媒体播放器**选项设置队列的来源。如果省略该选项，则使用第一个正在播放的播放器。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中转移队列：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要将队列转移到的 Music Assistant 媒体播放器。
6. 在该目标显示的动作中，在 **Music Assistant** 下，选择 **转移队列**。
7. 填写你要使用的选项。
8. 选择 **保存**。

### UI 中的选项

- **`Source media player`**：拥有你要转移的队列的源媒体播放器。如果省略，则使用第一个正在播放的播放器。
- **`Autoplay`**：启用后，队列转移完成后目标播放器将开始播放。禁用时，队列会被转移但不会开始播放。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `music_assistant.transfer_queue`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: music_assistant.transfer_queue
  target:
    entity_id: media_player.kitchen_speaker
  data:
    source_player: media_player.living_room_speaker
```

</details>

这会将队列从客厅音箱转移到厨房音箱。

### YAML 中的选项

- **`source_player`**（`string`，可选）：拥有你要转移的队列的源媒体播放器。如果省略，则使用第一个正在播放的播放器。
- **`auto_play`**（`boolean`，可选，默认 `false`）：设置为 `true` 时，队列转移完成后目标播放器将开始播放。设置为 `false` 时，队列会被转移但不会开始播放。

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



- [播放媒体](/home-assistant/actions/music_assistant.play_media/)：在 Music Assistant 播放器上播放媒体，并提供精细的控制选项。




- [获取队列详情](/home-assistant/actions/music_assistant.get_queue/)：检索 Music Assistant 播放器当前活动队列的详细信息。
