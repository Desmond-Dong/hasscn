---
title: 播放指定媒体
action: media_player.play_media
domain: media_player
description: 在媒体播放器上播放特定媒体。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - media_player.browse_media
  - media_player.search_media
  - media_player.select_source
search: false
---

# 播放指定媒体

使用此动作在媒体播放器上播放特定媒体，例如歌曲、播放列表或视频。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中播放媒体：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要控制的媒体播放器。
6. 从该目标显示的动作中，选择 **Play specified media**。
7. 选择您想要播放的 **Media**，并根据需要设置其他选项。
8. 选择 **Save**。

### 用户界面中的选项

- **`Media`**：要播放的媒体。使用媒体选择器浏览媒体播放器上可用的内容。
- **`Enqueue`**（可选）：新媒体如何与当前队列交互，例如立即播放或添加到队列。仅适用于支持队列的媒体播放器。
- **`Announce`**（可选）：开启后将以公告形式播放媒体，暂时中断当前播放。仅适用于支持公告的媒体播放器。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `media_player.play_media`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.living_room
  data:
    media_content_id: "https://example.com/stream/aac"
    media_content_type: music
```

</details>

这会在 `media_player.living_room` 上播放给定的流。

### YAML 中的选项

- **`media_content_id`**（`string`，必需）：媒体标识符。格式取决于媒体播放器。例如，对于 Sonos 和 Cast 可以提供 URL，但对于 iTunes 只能提供播放列表 ID。
- **`media_content_type`**（`string`，必需）：媒体类型，例如 music、tvshow、video、episode、channel 或 playlist。
- **`enqueue`**（`string`，可选）：新媒体如何与当前队列交互，取值为 add、next、play 或 replace 之一。如果媒体播放器不支持此选项，则播放新媒体并忽略此选项。
- **`announce`**（`boolean`，可选，默认 `false`）：设置为 true 时以公告形式播放媒体，暂时中断当前播放并在之后恢复。如果媒体播放器不支持此功能，公告会播放，但被中断的媒体不会恢复播放。
- **`extra`**（`map`，可选）：发送给媒体播放器的额外数据，例如标题或缩略图。支持的值取决于媒体播放器。

#### extra 字典数据

`extra` 选项接受以下值。支持情况取决于媒体播放器，其中大部分仅适用于 Cast 设备。

```yaml
title:
  type: string
  description: 媒体的标题。
  required: false
thumb:
  type: string
  description: 缩略图 URL。
  required: false
current_time:
  type: float
  description: 距内容开始的秒数。对于未指定位置的直播内容，流将从直播位置开始。
  required: false
autoplay:
  type: boolean
  description: 媒体是否自动播放。
  default: true
  required: false
stream_type:
  type: string
  description: "描述媒体内容的类型，取值为 NONE、BUFFERED 或 LIVE 之一。"
  required: false
subtitles:
  type: string
  description: 在 Cast 上显示的字幕文件的 URL。
  required: false
subtitles_lang:
  type: string
  description: 字幕的语言。
  required: false
subtitles_mime:
  type: string
  description: 字幕的 MIME 类型。
  required: false
subtitle_id:
  type: integer
  description: 要加载的字幕的 ID。
  required: false
enqueue:
  type: boolean
  description: 如果为 true，则将媒体加入队列而不是播放。
  default: false
  required: false
media_info:
  type: map
  description: 未明确列出的其他 MediaInformation 属性。
  required: false
metadata:
  type: map
  description: "媒体元数据对象，取值为 GenericMediaMetadata、MovieMediaMetadata、TvShowMediaMetadata、MusicTrackMediaMetadata 或 PhotoMediaMetadata 之一。"
  required: false
```

有关 Cast 值的更多详细信息，请参阅 [Google Cast MediaData](https://developers.google.com/cast/docs/reference/messages#MediaData) 和 [MediaInformation](https://developers.google.com/cast/docs/reference/web_receiver/cast.framework.messages.MediaInformation) 文档。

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

- `media_content_id` 的格式以及支持的 `extra` 值取决于媒体播放器。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 示例：播放带有标题和缩略图的流

此示例在 Cast 设备上播放音频流，并设置标题和缩略图：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.chromecast
  data:
    media_content_type: music
    media_content_id: "https://example.com/stream/aac"
    extra:
      thumb: "https://brands.home-assistant.io/_/homeassistant/logo.png"
      title: Home Assistant Radio
```

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [浏览媒体](/home-assistant/actions/media_player.browse_media/)：浏览媒体播放器上可用的媒体。




- [搜索媒体](/home-assistant/actions/media_player.search_media/)：搜索媒体播放器上可用的媒体。




- [选择媒体播放器音源](/home-assistant/actions/media_player.select_source/)：更改媒体播放器的输入音源。
