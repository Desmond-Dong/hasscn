---
title: 浏览媒体
action: media_player.browse_media
domain: media_player
response: required
description: 浏览媒体播放器上可用的媒体。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - media_player.search_media
  - media_player.play_media
search: false
---

# 浏览媒体

使用此动作浏览媒体播放器提供的媒体树，类似于在媒体播放器界面中浏览媒体。它非常适合在自动化或脚本中先按特定类别查找媒体，然后再播放。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中浏览媒体：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要浏览的媒体播放器。
6. 从该目标显示的动作中，选择 **Browse media**。
7. 如果您想浏览树的特定部分，请设置内容选项。
8. 选择 **Save**。

### 界面中的选项

- **`Content type`**（可选）：要浏览的内容类型，例如音乐、播放列表或视频。可用类型取决于媒体播放器。
- **`Content ID`**（可选）：要浏览进入的内容。可用 ID 取决于媒体播放器。留空以返回浏览树的顶层。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `media_player.browse_media`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: media_player.browse_media
  target:
    entity_id: media_player.living_room
  response_variable: top_level
```

</details>

这将返回 `media_player.living_room` 浏览树的顶层。

### YAML 中的选项

- **`media_content_type`**（`string`，可选）：要浏览的内容类型，例如音乐、播放列表或视频。可用类型取决于媒体播放器。
- **`media_content_id`**（`string`，可选）：要浏览进入的内容。可用 ID 取决于媒体播放器。留空以返回浏览树的顶层。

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

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回一个媒体树对象，您可以将其存储在响应变量中。响应包含以下字段：

- `title`：当前层级的显示名称。
- `media_class`：当前项目的类型，例如目录、音乐或视频。
- `media_content_type`：内容类型标识符。
- `media_content_id`：内容 ID，特定于媒体播放器。
- `children_media_class`：children 数组中项目的类型。
- `children`：子项目列表，每个项目具有类似的属性。

结构和内容类型因媒体播放器而异。内容 ID 通常是 URL 编码的。

以下示例浏览 Sonos 设备上的特定艺术家。`media_content_id` 的格式（`A:ALBUMARTIST/artist_name`）是 Sonos 特有的：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: media_player.browse_media
  target:
    entity_id: media_player.living_room
  data:
    media_content_id: A:ALBUMARTIST/Beatles
    media_content_type: album
  response_variable: albums
```

</details>

响应的简化示例如下：

```yaml
media_player.living_room:
  title: Beatles
  media_class: album
  media_content_type: album
  media_content_id: A:ALBUMARTIST/Beatles
  children_media_class: directory
  children:
    - title: A Hard Day's Night
      media_class: album
      media_content_type: album
      media_content_id: A:ALBUMARTIST/Beatles/A%20Hard%20Day's%20Night
    - title: Abbey Road
      media_class: album
      media_content_type: album
      media_content_id: A:ALBUMARTIST/Beatles/Abbey%20Road
```

## 了解更多

- 此动作仅适用于支持浏览媒体的媒体播放器。响应的结构取决于媒体播放器。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [搜索媒体](/home-assistant/actions/media_player.search_media/)：搜索媒体播放器上可用的媒体。




- [播放指定媒体](/home-assistant/actions/media_player.play_media/)：在媒体播放器上播放特定媒体。
