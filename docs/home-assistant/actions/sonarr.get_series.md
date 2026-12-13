---
title: 获取剧集
action: sonarr.get_series
domain: sonarr
response: required
description: 检索 Sonarr 媒体库中的所有剧集及其详细信息和统计数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - sonarr.get_episodes
  - sonarr.get_upcoming
  - sonarr.get_wanted
search: false
---

# 获取剧集

使用此动作（action）检索 Sonarr 媒体库中所有剧集的列表，以及它们的详细信息和统计数据。

例如，你可以使用结果来构建你正在追的剧集列表。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中获取剧集列表：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Sonarr: 获取剧集**。
6. 选择要查询的 **Sonarr 条目**。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `series_data`。
8. 选择 **保存**。

此动作不支持目标（target）。在用户界面中，系统不会提示你选择区域（area）、设备（device）、实体（entity）或标签（label）。

### 用户界面中的选项

- **`Sonarr entry`**（必需）：要查询的 Sonarr 配置条目。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `sonarr.get_series`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sonarr.get_series
  data:
    entry_id: "01234567890abcdef1234567890abcde"
  response_variable: series_data
```

</details>

这会获取 Sonarr 媒体库中的所有剧集。

### YAML 中的选项

- **`entry_id`**（`string`，必需）：要查询的 Sonarr 配置条目。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含一个 `shows` 键，其中是以剧集标题为键的剧集映射。每个剧集包含以下字段：

- `id`: Sonarr 内部剧集 ID。
- `year`: 剧集首播年份。
- `tvdb_id`: TheTVDB ID。
- `imdb_id`: IMDb ID。
- `status`: 剧集状态，例如 `continuing` 或 `ended`。
- `monitored`: 该剧集是否被监控。
- `episode_file_count`: 已下载的剧集文件数量。
- `episode_count`: 剧集总数。
- `episodes_info`: 显示已下载和总剧集数的格式化字符串。
- `images`: 按类型分类的图片 URL 映射，包括海报（poster）、横幅（banner）、同人图（fanart）和清晰标志（clearlogo）。

响应的简短示例如下：

```yaml
shows:
  "1923":
    id: 19
    year: 2022
    tvdb_id: 416491
    imdb_id: "tt18335752"
    status: "ended"
    monitored: true
    episode_file_count: 7
    episode_count: 7
    episodes_info: "7/7 Episodes"
    images:
      banner: "https://artworks.thetvdb.com/banners/416491/banner.jpg"
      poster: "https://artworks.thetvdb.com/banners/416491/poster.jpg"
      fanart: "https://artworks.thetvdb.com/banners/416491/fanart.jpg"
      clearlogo: "https://artworks.thetvdb.com/banners/416491/clearlogo.png"
```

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



- [获取剧集](/home-assistant/actions/sonarr.get_episodes/)：检索 Sonarr 库中特定剧集的所有分集。




- [获取即将播出的剧集](/home-assistant/actions/sonarr.get_upcoming/)：从 Sonarr 日历中检索即将播出的剧集。




- [获取缺失剧集](/home-assistant/actions/sonarr.get_wanted/)：获取 Sonarr 正在搜索的缺失剧集。
