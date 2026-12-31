> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 随机播放媒体

使用此动作可以从您的 Jellyfin 媒体库中随机播放一个目录，例如整部剧集、电视节目或某一季。Jellyfin API 支持在开始播放时对目录进行随机排序。这会立即用随机排序后的媒体替换客户端当前的播放队列。

要按顺序播放媒体而不进行随机播放，请改用 [Play media](/home-assistant/actions/media_player.play_media/index.md)。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中随机播放媒体：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择您想要在其上播放的 Jellyfin 播放器。
6. 在该目标显示的动作中，在 **Jellyfin** 下，选择 **Play media shuffled**。
7. 填写您想要使用的选项。
8. 选择 **保存**。

### UI 中的选项

- **`Media`**：要播放的媒体。浏览到您想要随机播放的目录，例如某部剧集或某一季。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

在 YAML 中，此动作写作 `jellyfin.play_media_shuffle`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: jellyfin.play_media_shuffle
  target:
    entity_id: media_player.chrome
  data:
    media:
      media_content_id: 34361f3855c9c0ac39b0f7503fe86be0
```

</details>

此随机播放会在目标 Jellyfin 客户端上播放某部电视节目的完整一季。

### YAML 中的选项

- **`media`**（`map`，必需）：要播放的媒体，以映射（mapping）形式给出，其中包含您想要随机播放的目录的 `media_content_id`。

## 了解更多

- 要查找您想要播放的内容的 `media_content_id`，请使用 [`media_player.browse_media`](/home-assistant/actions/media_player.browse_media/index.md) 和 [`media_player.search_media`](/home-assistant/actions/media_player.search_media/index.md) 动作浏览或搜索您的媒体库。
- 随机播放适用于目录，例如某部剧集、电视节目或某一季。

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

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 media_player 实体。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
