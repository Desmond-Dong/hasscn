---
title: 获取种子
action: qbittorrent.get_torrents
domain: qbittorrent
response: required
description: 从一个 qBittorrent 实例获取当前的种子。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - qbittorrent.get_all_torrents
search: false
---

# 获取种子

使用此动作从你的某个 qBittorrent 实例获取当前的种子，例如在仪表盘上显示它们或在通知中发送摘要。你可以使用筛选器缩小结果范围，例如仅显示活动或已暂停的种子。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中获取种子：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **qBittorrent: Get torrents**。
6. 选择你想要的 qBittorrent **Device** 和 **Torrent filter**。
7. 选择 **Save**。

此动作不支持目标。请使用 **Device** 选项选择 qBittorrent 实例。

### 用户界面中的选项

- **`Device`**：要从中获取种子的 qBittorrent 实例。
- **`Torrent filter`**：返回哪些种子，例如全部、活动、非活动、已暂停、做种、已开始或出错。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `qbittorrent.get_torrents`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: qbittorrent.get_torrents
  data:
    device_id: YOUR_DEVICE_ID
    torrent_filter: active
  response_variable: torrents
```

</details>

这将返回所选 qBittorrent 实例的活动种子。

### YAML 中的选项

- **`device_id`**（`string`，必需）：要从中获取种子的 qBittorrent 实例。
- **`torrent_filter`**（`string`，必需）：返回哪些种子。可选值为 `all`、`active`、`inactive`、`paused`、 `seeding`、`started` 或 `errored`。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回一个包含符合筛选条件的种子的字典。每个种子以其名称作为键。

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



- [获取所有种子](/home-assistant/actions/qbittorrent.get_all_torrents/)：从所有 qBittorrent 实例获取当前的种子。
