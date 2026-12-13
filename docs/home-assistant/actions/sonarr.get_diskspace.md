---
title: 获取磁盘空间
action: sonarr.get_diskspace
domain: sonarr
response: required
description: 检索 Sonarr 中配置的所有存储位置的磁盘空间信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - sonarr.get_series
  - sonarr.get_queue
search: false
---

# 获取磁盘空间

使用此动作（action）检索 Sonarr 中配置的所有存储位置的磁盘空间信息。

例如，当可用空间不足时，你可以使用结果来提醒自己。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中获取磁盘空间信息：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Sonarr: Get disk space**。
6. 选择要查询的 **Sonarr entry**，并可选择一个 **Space unit**。
7. 在 **Response variable** 字段中，输入一个名称来存储磁盘空间数据，例如 `disk_data`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域（area）、设备（device）、实体（entity）或标签（label）。

### 用户界面中的选项

- **`Sonarr entry`**（必需）：要查询的 Sonarr 配置条目。
- **`Space unit`**（可选）：空间值的单位。对于基于 1024 的值，请使用二进制单位，如 KiB、MiB、GiB、TiB 或 PiB；对于基于 1000 的值，请使用十进制单位，如 KB、MB、GB、TB 或 PB。默认为字节（bytes）。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `sonarr.get_diskspace`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sonarr.get_diskspace
  data:
    entry_id: "01234567890abcdef1234567890abcde"
    space_unit: GB
  response_variable: disk_data
```

</details>

这会获取磁盘空间信息，其值以千兆字节（GB）表示。

### YAML 中的选项

- **`entry_id`**（`string`，必需）：要查询的 Sonarr 配置条目。
- **`space_unit`**（`string`，可选，默认 `bytes`）：空间值的单位。接受的值为 bytes、KB、KiB、MB、 MiB、GB、GiB、TB、TiB、PB 和 PiB。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含一个 `disks` 键，其中是一个以路径为键的磁盘信息映射。每个磁盘包含以下字段：

- `path`：存储路径。
- `label`：磁盘标签（如果可用）。
- `free_space`：以所选单位表示的可用空间。
- `total_space`：以所选单位表示的总空间。
- `unit`：用于空间值的单位。
- `usage_percent`：磁盘空间使用百分比。

响应的简化示例如下：

```yaml
disks:
  "/mnt/media":
    path: "/mnt/media"
    label: "Media Storage"
    free_space: 1862.65
    total_space: 3725.29
    unit: "GB"
    usage_percent: 50.0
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




- [获取队列](/home-assistant/actions/sonarr.get_queue/)：获取当前在 Sonarr 下载队列中的剧集及其进度和详细信息。
