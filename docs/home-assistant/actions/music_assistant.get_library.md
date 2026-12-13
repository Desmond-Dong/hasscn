---
title: 获取媒体库项目
action: music_assistant.get_library
domain: music_assistant
response: required
description: 从 Music Assistant 媒体库中检索项目。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - music_assistant.search
  - music_assistant.play_media
search: false
---

# 获取媒体库项目

使用此动作从您的 Music Assistant 媒体库中检索项目。它让您能够以编程方式访问媒体库项目的简要信息，可用于构建待播放的曲目队列。

此动作不会更改播放器上的任何内容。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取媒体库项目：

1. 进入 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Music Assistant: Get library items**。
6. 填写您想要使用的选项。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `library_items`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。您可以通过 **Music Assistant instance** 选项来选择 Music Assistant 实例。

### 用户界面中的选项

- **`Music Assistant instance`**：要从中检索项目的 Music Assistant 实例。
- **`Media type`**：要请求项目的媒体类型。
- **`Favorites only`**：仅返回被标记为收藏的项目。
- **`Search`**：用于筛选媒体库项目的可选搜索字符串。
- **`Limit`**：返回项目的最大数量。
- **`Offset`**：列表中开始返回项目的位置。
- **`Order by`**：用于排序列表的字段。
- **`Album type filter (albums library only)`**：当媒体类型为专辑时，将结果限制为这些专辑类型。
- **`Enable album artists filter (only for artist library)`**：当媒体类型为艺术家时，仅返回专辑艺术家。
- **`Username`**：从此 Music Assistant 用户的媒体库中检索项目。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `music_assistant.get_library`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: music_assistant.get_library
  data:
    config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
    media_type: track
  response_variable: library_items
```

</details>

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要从中检索项目的 Music Assistant 实例的 ID。在可视化编辑器的下拉菜单中选择该实例，然后切换到 YAML 读取该值。
- **`media_type`**（`string`，必需）：要请求项目的媒体类型。可选值之一：`artist`、`album`、`audiobook`、`playlist`、`podcast`、`track` 或 `radio`。
- **`favorite`**（`boolean`，可选，默认 `false`）：仅返回被标记为收藏的项目。
- **`search`**（`string`，可选）：用于筛选媒体库项目的可选搜索字符串。
- **`limit`**（`integer`，可选，默认 `25`）：返回项目的最大数量。
- **`offset`**（`integer`，可选，默认 `0`）：列表中开始返回项目的位置。
- **`order_by`**（`string`，可选）：用于排序列表的字段，例如 `name`、`year` 或 `random`。
- **`album_type`**（`[string, list]`，可选）：当媒体类型为专辑时，将结果限制为这些专辑类型。可选一个或多个：`album`、`single`、`compilation`、`ep` 或 `unknown`。
- **`album_artists_only`**（`boolean`，可选，默认 `false`）：当媒体类型为艺术家时，仅返回专辑艺术家。
- **`username`**（`string`，可选）：从此 Music Assistant 用户的媒体库中检索项目。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回一个包含匹配媒体库项目的 `items` 列表，以及您请求的 `limit`、`offset`、`order_by` 和 `media_type`。每个项目包含其名称和 URI 等详细信息，您可以将这些信息传递给[播放媒体](/home-assistant/actions/music_assistant.play_media/)动作。

此示例开始播放十首随机曲目：

<details>
<summary>示例 YAML 配置</summary>

```yaml
script: |
  sequence:
    - action: music_assistant.get_library
      data:
        config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
        media_type: track
        limit: 10
        order_by: random
      response_variable: random_tracks
    - action: music_assistant.play_media
      target:
        entity_id: media_player.kitchen_speaker
      data:
        media_id: "{{ random_tracks['items'] | map(attribute='uri') | list }}"
        media_type: track
        enqueue: replace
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



- [搜索 Music Assistant](/home-assistant/actions/music_assistant.search/)：在 Music Assistant 资料库及所有提供方上执行全局搜索。




- [播放媒体](/home-assistant/actions/music_assistant.play_media/)：在 Music Assistant 播放器上播放媒体，并提供精细的控制选项。
