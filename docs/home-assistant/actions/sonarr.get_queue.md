---
title: 获取队列
action: sonarr.get_queue
domain: sonarr
response: required
description: 获取当前在 Sonarr 下载队列中的剧集及其进度和详细信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - sonarr.get_series
  - sonarr.get_wanted
search: false
---

# 获取队列

使用此动作（action）可以获取当前下载队列中的所有剧集，以及它们的进度和详细信息。

例如，您可以使用结果在下载仍在进行时通知自己。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中获取下载队列：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Sonarr: Get queue**。
6. 选择要查询的 **Sonarr entry**，并可选择设置 **Max items**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `queue_data`。
8. 选择 **Save**。

此动作不支持目标（target）。在 UI 中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label）。

### UI 中的选项

- **`Sonarr entry`**（必需）：要查询的 Sonarr 配置条目。
- **`Max items`**（可选）：要返回的队列条目的最大数量。使用 0 表示无限制。最大值为 500。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `sonarr.get_queue`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sonarr.get_queue
  data:
    entry_id: "01234567890abcdef1234567890abcde"
    max_items: 50
  response_variable: queue_data
```

</details>

这将从下载队列中获取最多 50 个条目。

### YAML 中的选项

- **`entry_id`**（`string`，必需）：要查询的 Sonarr 配置条目。
- **`max_items`**（`integer`，可选，默认 `0`）：要返回的队列条目的最大数量。使用 0 表示无限制。最大值为 500。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含一个 `shows` 键，其中是一个以下载标题为键的队列条目映射。每个队列条目包含以下字段：

- `id`: 内部队列条目 ID。
- `series_id`: 内部 Sonarr 剧集 ID。
- `episode_id`: 内部剧集 ID。
- `title`: 剧集标题。
- `download_title`: 下载发布名称。
- `season_number`: 季数。
- `episode_number`: 集数。
- `episode_title`: 剧集标题。
- `episode_identifier`: 格式化的标识符，例如 `S01E01`。
- `progress`: 下载进度百分比。
- `size`: 总下载大小（字节）。
- `size_left`: 剩余下载大小（字节）。
- `status`: 下载状态，例如 `downloading` 或 `paused`。
- `tracked_download_status`: 跟踪下载状态，例如 `ok` 或 `warning`。
- `tracked_download_state`: 跟踪下载状态，例如 `downloading`。
- `quality`: 画质配置文件名称，例如 `Bluray-1080p`。
- `languages`: 语言名称列表。
- `download_client`: 下载客户端名称。
- `download_id`: 下载客户端为此下载分配的 ID。
- `indexer`: 索引器名称。
- `protocol`: 下载协议，例如 `ProtocolType.TORRENT` 或 `ProtocolType.USENET`。
- `episode_has_file`: 该剧集是否已有文件。
- `estimated_completion_time`: 预计完成时间戳，未知时为空。
- `time_left`: 剩余时间，未知时为空。
- `images`: 按类型分类的剧集图片 URL 映射，包括海报、横幅、同人图和清晰标志。

响应的简化示例如下：

```yaml
shows:
  "Homeland.S02.Bluray.EAC3.5.1.1080p.x265-iVy":
    id: 785716933
    series_id: 65
    episode_id: 2497
    title: "Homeland"
    download_title: "Homeland.S02.Bluray.EAC3.5.1.1080p.x265-iVy"
    season_number: 2
    episode_number: 12
    episode_title: "The Choice"
    episode_identifier: "S02E12"
    progress: "3.80%"
    size: 13525611258
    size_left: 13011284730
    status: "paused"
    quality: "Bluray-1080p"
    languages:
      - "English"
    download_client: "qBittorrent"
    protocol: "ProtocolType.TORRENT"
    episode_has_file: false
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



- [获取剧集](/home-assistant/actions/sonarr.get_series/)：检索 Sonarr 媒体库中的所有剧集及其详细信息和统计数据。




- [获取缺失剧集](/home-assistant/actions/sonarr.get_wanted/)：获取 Sonarr 正在搜索的缺失剧集。
