---
title: 获取缺失剧集
action: sonarr.get_wanted
domain: sonarr
response: required
description: 获取 Sonarr 正在搜索的缺失剧集。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - sonarr.get_series
  - sonarr.get_episodes
  - sonarr.get_upcoming
search: false
---

# 获取缺失剧集

使用此动作获取 Sonarr 正在搜索的缺失剧集。

例如，您可以使用结果来跟踪您的媒体库中还缺少多少剧集。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取缺失剧集：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Sonarr: Get wanted**。
6. 选择要查询的 **Sonarr 条目**，并可选择设置 **最大条目数**。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `wanted_data`。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Sonarr entry`**（必需）：要查询的 Sonarr 配置条目。
- **`Max items`**（可选）：返回的缺失剧集的最大数量。使用 0 表示无限制。最大值为 500。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `sonarr.get_wanted`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sonarr.get_wanted
  data:
    entry_id: "01234567890abcdef1234567890abcde"
    max_items: 100
  response_variable: wanted_data
```

</details>

这将获取最多 100 个缺失剧集。

### YAML 中的选项

- **`entry_id`**（`string`，必需）：要查询的 Sonarr 配置条目。
- **`max_items`**（`integer`，可选，默认 `0`）：返回的缺失剧集的最大数量。使用 0 表示无限制。最大值为 500。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含一个 `episodes` 键，其中以剧集名称和剧集标识符为键的缺失剧集映射，例如 `Westworld S00E62`。每个剧集包含以下字段：

- `id`：内部剧集 ID。
- `series_id`：内部 Sonarr 剧集 ID。
- `season_number`：季编号。
- `episode_number`：集编号。
- `episode_identifier`：格式化的标识符，例如 `S01E01`。
- `title`：剧集标题。
- `air_date`：本地时间的播出日期。
- `air_date_utc`：UTC 时间的播出日期。
- `overview`：剧集概述或描述。
- `has_file`：剧集文件是否存在。
- `monitored`：该剧集是否被监控。
- `runtime`：剧集时长（分钟）。
- `tvdb_id`：剧集的 TheTVDB ID。
- `series_title`：剧集名称。
- `series_year`：剧集首播年份。
- `series_tvdb_id`：剧集的 TheTVDB ID。
- `series_imdb_id`：剧集的 IMDb ID。
- `series_status`：剧集状态。
- `network`：播出该剧集的电视网。
- `images`：按类型分类的剧集图片 URL 映射，包括海报、横幅、同人图和清晰标志。

响应的简化示例如下：

```yaml
episodes:
  "Westworld S00E62":
    id: 1346
    series_id: 3
    season_number: 0
    episode_number: 62
    episode_identifier: "S00E62"
    title: "Westworld: Original Movie"
    air_date: "1973-11-21 00:00:00"
    air_date_utc: "1973-11-22 02:00:00+00:00"
    overview: >-
      In the then-future year of 1983, a high-tech, highly realistic adult
      amusement park called Delos features three themed worlds.
    has_file: false
    monitored: true
    runtime: 88
    tvdb_id: 11348391
    series_title: "Westworld"
    series_year: 2016
    series_status: "ended"
    network: "HBO"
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




- [获取剧集](/home-assistant/actions/sonarr.get_episodes/)：检索 Sonarr 库中特定剧集的所有分集。




- [获取即将播出的剧集](/home-assistant/actions/sonarr.get_upcoming/)：从 Sonarr 日历中检索即将播出的剧集。
