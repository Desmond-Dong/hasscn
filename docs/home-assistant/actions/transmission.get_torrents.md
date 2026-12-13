---
title: 获取种子
action: transmission.get_torrents
domain: transmission
response: required
description: 返回 Transmission 中当前的种子。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - transmission.add_torrent
  - transmission.start_torrent
  - transmission.stop_torrent
search: false
---

# 获取种子

使用此动作获取 Transmission 中当前的种子。你可以按种子状态筛选结果，该动作会将匹配的种子作为响应数据返回，供你在模板中使用。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取种子：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Transmission: Get torrents**。
6. 选择你的 **Transmission entry** 并选择一个 **Torrent filter**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `torrents`。
8. 选择 **Save**。```

此动作不支持目标。在用户界面中，你通过 **Transmission entry** 字段选择 Transmission 集成，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Transmission entry`**（必需）：要从中读取种子的 Transmission 集成条目。
- **`Torrent filter`**（必需）：返回哪些种子：全部（all）、活动（active）、已开始（started）、已暂停（paused）或已完成（completed）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `transmission.get_torrents`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: transmission.get_torrents
  data:
    entry_id: YOUR_TRANSMISSION_ENTRY_ID
    torrent_filter: all
  response_variable: torrents
```

</details>

### YAML 中的选项

- **`entry_id`**（`string`，必需）：要从中读取种子的 Transmission 集成条目。
- **`torrent_filter`**（`string`，必需）：返回哪些种子：`all`、`active`、`started`、`paused` 或 `completed`。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

该动作返回一个以每个种子名称为键的映射。

- `id`：种子的 ID。
- `name`：种子的名称。
- `status`：种子的当前状态。
- `percent_done`：种子已完成的百分比。
- `ratio`：种子的分享率。
- `eta`：预计剩余时间，不可用时为空。
- `added_date`：种子添加的时间，采用 ISO 8601 格式。
- `done_date`：种子完成的时间，采用 ISO 8601 格式，未完成时为空。
- `download_dir`：种子的下载目录。
- `labels`：分配给种子的标签列表。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [添加种子](/home-assistant/actions/transmission.add_torrent/)：在 Transmission 中添加一个要下载的新种子。




- [开始下载种子](/home-assistant/actions/transmission.start_torrent/)：在 Transmission 中开始下载种子。




- [停止种子](/home-assistant/actions/transmission.stop_torrent/)：停止 Transmission 中的种子。
