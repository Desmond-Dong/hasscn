---
title: 播放媒体
action: music_assistant.play_media
domain: music_assistant
description: 在 Music Assistant 播放器上播放媒体，并提供精细的控制选项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - music_assistant.play_announcement
  - music_assistant.transfer_queue
search: false
---

# 播放媒体

使用此动作在 Music Assistant 播放器上播放媒体。它比标准的[播放媒体](/home-assistant/integrations/media_player/#action-play-media)动作提供更多控制：您可以一次将多个项目加入队列、指定特定的曲目或专辑，并开启电台模式以用相似曲目填充队列。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中播放媒体：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要在其上播放媒体的 Music Assistant 媒体播放器。
6. 在该目标显示的动作中，在 **Music Assistant** 下，选择 **Play media**。
7. 填写您想要使用的选项。
8. 选择 **Save**。

### UI 中的选项

- **`Media ID(s)`**：您想要播放的项目的 URI 或名称。指定一个列表以播放或将多个项目加入队列。
- **`Media type`**：要播放的内容类型，例如艺术家、专辑、曲目或播放列表。省略时自动确定。
- **`Artist name`**：当在 Media ID 字段中按名称指定曲目或专辑时，您可以选择按此艺术家名称限制结果。
- **`Album name`**：当在 Media ID 字段中按名称指定曲目时，您可以选择按此专辑名称限制结果。
- **`Enqueue`**：内容应立即播放还是添加到队列中。
- **`Enable radio mode`**：开启电台模式，根据所选内容自动生成播放列表。
- **`Shuffle`**：是否以随机顺序播放内容。仅在内容立即开始播放时适用。留空时，由队列的随机播放设置和内容类型决定。
- **`Start item`**：开始播放的项目，而不是第一个。使用 `latest` 可从最新一集开始播放播客，或输入要开始播放的曲目或剧集的 URI、ID 或部分名称（至少 3 个字符）。
- **`Username`**：使用此 Music Assistant 用户来调整播放日志条目。如果指定的用户配置了提供者过滤，媒体项目的选择将相应地进行。例如，这会影响有声书的续播点获取。留空时，如果发出请求的 Home Assistant 用户的用户名与某个 Music Assistant 用户匹配，则默认为该用户。当您从自动化或脚本中调用此动作时，请显式设置用户名，以便将请求归属于正确的用户。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `music_assistant.play_media`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: music_assistant.play_media
  target:
    entity_id: media_player.kitchen_speaker
  data:
    media_id: spotify://playlist/aabbccddeeff
```

</details>

### YAML 中的选项

- **`media_id`**（`[string, list]`，必需）：您想要播放的项目的 URI 或名称。指定一个列表以播放或将多个项目加入队列。
- **`media_type`**（`string`，可选）：要播放的内容类型。可选：`artist`、`album`、`audiobook`、`folder`、`playlist`、`podcast`、`track` 或 `radio`。省略时自动确定。
- **`artist`**（`string`，可选）：当在 `media_id` 字段中按名称指定曲目或专辑时，您可以选择按此艺术家名称限制结果。
- **`album`**（`string`，可选）：当在 `media_id` 字段中按名称指定曲目时，您可以选择按此专辑名称限制结果。
- **`enqueue`**（`string`，可选）：内容应立即播放还是添加到队列中。可选：`play`、`replace`、`next`、`replace_next` 或 `add`。
- **`radio_mode`**（`boolean`，可选，默认 `false`）：开启电台模式，根据所选内容自动生成播放列表。
- **`shuffle`**（`boolean`，可选，默认 `Decided by the queue's shuffle setting and the type of content`）：是否以随机顺序播放内容。仅在内容立即开始播放时适用。
- **`start_item`**（`string`，可选）：开始播放的项目，而不是第一个。使用 `latest`（或 `newest`）可从最新一集开始播放播客，或提供要开始播放的曲目或剧集的 URI、ID 或部分名称（至少 3 个字符）。
- **`username`**（`string`，可选）：使用此 Music Assistant 用户来调整播放日志条目。如果指定的用户配置了提供者过滤，媒体项目的选择将相应地进行。例如，这会影响有声书的续播点获取。留空时，如果发出请求的 Home Assistant 用户的用户名与某个 Music Assistant 用户匹配，则默认为该用户。当您从自动化或脚本中调用此动作时，请显式设置用户名，以便将请求归属于正确的用户。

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

## 须知

- `media_id` 可以是曲目、艺术家或专辑名称（例如 `Queen`）、与艺术家组合的名称（例如 `Queen - Innuendo`）、流媒体提供者的 URI（例如 `spotify://artist/12345`），或流媒体提供者的 URL。
- 当您播放播客时，Music Assistant 会从最旧的一集开始将其剧集加入队列。要收听最新一集，例如在早间新闻例程中，请将 `start_item` 设置为 `latest`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: music_assistant.play_media
  target:
    entity_id: media_player.kitchen_speaker
  data:
    media_id: spotify://podcast/aabbccddeeff
    media_type: podcast
    start_item: latest
```

</details>

  某些提供者（如 Spotify）刷新其剧集列表的频率较低，因此它们提供的最新一集可能落后于播客自身的订阅源。
- 要无论队列当前的随机播放设置如何都以随机顺序开始播放专辑或播放列表，请将 `shuffle` 设置为 `true`。无需先调用 `media_player.shuffle_set`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: music_assistant.play_media
  target:
    entity_id: media_player.kitchen_speaker
  data:
    media_id: spotify://playlist/aabbccddeeff
    enqueue: replace
    shuffle: true
```

</details>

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



- [播放公告](/home-assistant/actions/music_assistant.play_announcement/)：在 Music Assistant 播放器上播放公告，并提供精细的控制选项。




- [转移播放队列](/home-assistant/actions/music_assistant.transfer_queue/)：将一个播放器的队列转移到另一个 Music Assistant 播放器。
