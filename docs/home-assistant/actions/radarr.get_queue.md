---
title: 获取下载队列
action: radarr.get_queue
domain: radarr
response: required
description: 获取当前位于 Radarr 下载队列中的所有电影及其进度和详细信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - radarr.get_movies
search: false
---

# 获取下载队列

使用此动作获取当前位于 Radarr 下载队列中的所有电影，包括它们的进度和详细信息。

例如，你可以使用结果在下载完成时通知自己。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取下载队列：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Radarr: 获取下载队列**。
6. 选择要从中获取队列的 **Radarr 条目**。这是你在 Home Assistant 中设置的 Radarr 连接。如果你添加了多个 Radarr 服务器，请选择你想要其下载队列的那一个。_可选_：设置 **最大条目数** 来限制返回的队列条目数量。
7. 在 **响应变量** 字段中，输入一个用于存储队列数据的名称，例如 `queue`。你将在后续步骤中使用此名称来读取队列。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Radarr entry`**（必需）：要从中获取队列的 Radarr 配置条目。这是你在 Home Assistant 中设置的 Radarr 连接。如果你添加了多个 Radarr 服务器，请选择你想要其下载队列的那一个。
- **`Max items`**（可选）：要返回的队列条目的最大数量。设置为 0 可返回所有条目。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `radarr.get_queue`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: radarr.get_queue
  data:
    entry_id: 01234567890abcdef1234567890abcde
  response_variable: queue
```

</details>

这将获取你的 Radarr 下载队列中的所有电影。

### YAML 中的选项

- **`entry_id`**（`string`，必需）：要从中获取队列的 Radarr 配置条目。这是你在 Home Assistant 中设置的 Radarr 连接。如果你添加了多个 Radarr 服务器，请选择你想要其下载队列的那一个。
- **`max_items`**（`integer`，可选，默认 `0`）：要返回的队列条目的最大数量。设置为 0 可返回所有 条目。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含一个 `movies` 映射，以下载标题为键。每个队列条目包含以下字段：

- `id`：队列条目的内部 ID。
- `movie_id`：Radarr 电影的内部 ID。
- `title`：电影标题。
- `download_title`：下载发布的名称。
- `progress`：下载进度百分比。
- `size`：总下载大小（字节）。
- `size_left`：剩余下载大小（字节）。
- `status`：下载状态，例如 `downloading` 或 `queued`。
- `tracked_download_status`：跟踪的下载状态。
- `tracked_download_state`：跟踪的下载状态（state）。
- `download_client`：下载客户端名称。
- `download_id`：下载客户端为此下载分配的 ID。
- `indexer`：索引器名称。
- `protocol`：下载协议，例如 `torrent` 或 `usenet`。
- `estimated_completion_time`：预计完成时间。
- `time_left`：剩余时间。
- `quality`：画质配置文件名称，例如 `Bluray-1080p`。
- `languages`：语言名称列表。
- `custom_format_score`：自定义格式评分。
- `images`：按类型（例如海报或同人图）分类的图片 URL 映射。

响应的简化示例如下：

```yaml
movies:
  The.Matrix.1999.1080p.BluRay.x264:
    id: 123456789
    movie_id: 1
    title: The Matrix
    download_title: The.Matrix.1999.1080p.BluRay.x264
    progress: "45.32%"
    size: 8589934592
    size_left: 4697620070
    status: downloading
    tracked_download_status: ok
    tracked_download_state: downloading
    quality: Bluray-1080p
    languages:
      - English
    download_client: qBittorrent
    indexer: My Indexer
    protocol: torrent
    estimated_completion_time: "2024-01-15T18:30:00Z"
    time_left: "01:23:45"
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



- [获取电影](/home-assistant/actions/radarr.get_movies/)：获取 Radarr 中的所有电影及其详细信息和状态。
