---
title: 添加种子
action: transmission.add_torrent
domain: transmission
description: 在 Transmission 中添加一个要下载的新种子。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - transmission.remove_torrent
  - transmission.start_torrent
  - transmission.get_torrents
search: false
---

# 添加种子

使用此动作在 Transmission 中添加一个要下载的新种子。你可以通过 URL、磁力链接、Base64 编码的种子文件或本地文件来添加种子。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要通过自动化或脚本添加种子：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Transmission: Add torrent**。
6. 选择你的 **Transmission 条目**，并输入要添加的 **种子**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，你通过 **Transmission 条目** 字段来选择 Transmission 集成，而不是选择区域、设备、实体或标签。

### UI 中的选项

- **`Transmission entry`**（必需）：要添加种子的 Transmission 集成条目。
- **`Torrent`**（必需）：要添加的种子。可以是 HTTP、HTTPS 或 FTP URL、磁力链接、Base64 编码的种子文件，或本地文件的路径。本地文件路径必须位于 `allowlist_external_dirs` 列表中。
- **`Download path`**（可选）：下载目录的绝对路径。如果留空，Transmission 将使用其默认下载目录。
- **`Labels`**（可选）：要分配给该种子的标签列表，以逗号分隔。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `transmission.add_torrent`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: transmission.add_torrent
  data:
    entry_id: YOUR_TRANSMISSION_ENTRY_ID
    torrent: "http://releases.ubuntu.com/24.04/ubuntu-24.04-desktop-amd64.iso.torrent"
```

</details>

### YAML 中的选项

- **`entry_id`**（`string`，必需）：要添加种子的 Transmission 集成条目。要找到该值，请前往 [![Open **设置** > **工具** > **动作** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，选择此动作，选择你的集成，然后切换到 YAML 模式读取 `entry_id`。
- **`torrent`**（`string`，必需）：要添加的种子。可以是 HTTP、HTTPS 或 FTP URL、磁力链接、 Base64 编码的种子文件，或本地文件的路径。本地文件路径 必须位于 `allowlist_external_dirs` 列表中。
- **`download_path`**（`string`，可选）：下载目录的绝对路径。如果留空， Transmission 将使用其默认下载目录。
- **`labels`**（`string`，可选）：要分配给该种子的标签列表，以逗号分隔。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：从订阅项下载种子

此脚本添加一个种子并为其打上标签，以便后续的自动化稍后对其进行处理，例如在下载完成后将其移除。

- **动作**：Transmission: Add torrent

<details>
<summary>添加带标签种子的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
script: |
  alias: "Add labeled torrent"
  sequence:
    - action: transmission.add_torrent
      data:
        entry_id: YOUR_TRANSMISSION_ENTRY_ID
        torrent: "http://releases.ubuntu.com/24.04/ubuntu-24.04-desktop-amd64.iso.torrent"
        labels: "Notify,Remove"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [移除种子](/home-assistant/actions/transmission.remove_torrent/)：从 Transmission 中移除一个种子。




- [开始下载种子](/home-assistant/actions/transmission.start_torrent/)：在 Transmission 中开始下载种子。




- [获取种子](/home-assistant/actions/transmission.get_torrents/)：返回 Transmission 中当前的种子。
