---
title: 搜索 Music Assistant
action: music_assistant.search
domain: music_assistant
response: required
description: 在 Music Assistant 资料库及所有提供方上执行全局搜索。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - music_assistant.get_library
  - music_assistant.play_media
search: false
---

# 搜索 Music Assistant

使用此动作可同时搜索 Music Assistant 资料库及所有已连接的提供方。这使你可以通过编程方式访问音乐提供方的完整目录，从而构建一个可以查找并播放任意曲目的仪表盘。

此动作不会对播放器进行任何更改。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中进行搜索：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Music Assistant: Search Music Assistant**。
6. 填写你要使用的选项。
7. 在 **响应变量** 字段中，输入一个用于存储影片数据的名称，例如 `search_results`。
8. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。你可以改为通过 **Music Assistant 实例** 选项来选择 Music Assistant 实例。

### UI 中的选项

- **`Music Assistant instance`**：要执行搜索的 Music Assistant 实例。
- **`Search name`**：要搜索的名称或标题。
- **`Media type(s)`**：要搜索的内容类型，例如艺术家、专辑、曲目、电台或播放列表。省略时为所有类型。
- **`Artist name`**：在搜索名称字段中指定曲目或专辑名称时，可以选择按此艺术家名称限制结果。
- **`Album name`**：在搜索名称字段中指定曲目名称时，可以选择按此专辑名称限制结果。
- **`Limit`**：每种媒体类型返回的最大条目数。
- **`Only library items`**：仅包含资料库中的结果。
- **`Username`**：在此 Music Assistant 用户的资料库中搜索。如果指定用户配置了提供方过滤，结果将相应地进行过滤。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `music_assistant.search`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: music_assistant.search
  data:
    config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
    name: "We Are The Champions"
  response_variable: search_results
```

</details>

### YAML 中的选项

- **`config_entry_id`**（`string`，必需）：要执行搜索的 Music Assistant 实例的 ID。在可视化编辑器的下拉菜单中选择实例，然后切换到 YAML 读取该值。
- **`name`**（`string`，必需）：要搜索的名称或标题。
- **`media_type`**（`[string, list]`，可选）：要搜索的内容类型。以下一项或多项：`artist`、`album`、`audiobook`、`playlist`、`podcast`、`track` 或 `radio`。省略时为所有类型。
- **`artist`**（`string`，可选）：在 `name` 字段中指定曲目或专辑名称时，可以选择按此艺术家名称限制结果。
- **`album`**（`string`，可选）：在 `name` 字段中指定曲目名称时，可以选择按此专辑名称限制结果。
- **`limit`**（`integer`，可选，默认 `5`）：每种媒体类型返回的最大条目数。
- **`library_only`**（`boolean`，可选，默认 `false`）：仅包含资料库中的结果。
- **`username`**（`string`，可选）：在此 Music Assistant 用户的资料库中搜索。如果指定用户配置了提供方过滤，结果将相应地进行过滤。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回按媒体类型分组的匹配条目列表：`artists`、`albums`、`tracks`、`playlists`、`radio`、`audiobooks` 和 `podcasts`。每个条目包含其名称和 URI 等详细信息，你可以将其传递给[播放媒体](/home-assistant/actions/music_assistant.play_media/)动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [获取媒体库项目](/home-assistant/actions/music_assistant.get_library/)：从 Music Assistant 媒体库中检索项目。




- [播放媒体](/home-assistant/actions/music_assistant.play_media/)：在 Music Assistant 播放器上播放媒体，并提供精细的控制选项。
