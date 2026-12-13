---
title: 移除种子
action: transmission.remove_torrent
domain: transmission
description: 从 Transmission 中移除一个种子。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - transmission.add_torrent
  - transmission.get_torrents
search: false
---

# 移除种子

使用此动作从 Transmission 中移除一个种子。您可以选择在移除种子的同时删除已下载的数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中移除种子：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当（When）** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行（Then do）** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Transmission: Remove torrent**。
6. 选择您的 **Transmission 条目**，并输入种子的 **ID**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，您通过 **Transmission 条目** 字段选择 Transmission 集成，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Transmission entry`**（必需）：该种子所属的 Transmission 集成条目。
- **`ID`**（必需）：种子的 ID。您可以通过 [Get torrents](/home-assistant/actions/transmission.get_torrents/) 动作或 `*_torrents` 传感器的 `torrent_info` 属性找到它。
- **`Delete data`**（可选）：是否同时删除已下载的数据。关闭时，仅移除种子，数据仍保留在磁盘上。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `transmission.remove_torrent`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: transmission.remove_torrent
  data:
    entry_id: YOUR_TRANSMISSION_ENTRY_ID
    id: 123
```

</details>

### YAML 中的选项

- **`entry_id`**（`string`，必需）：该种子所属的 Transmission 集成条目。
- **`id`**（`integer`，必需）：种子的 ID。您可以通过 [Get torrents](/home-assistant/actions/transmission.get_torrents/) 动作或 `*_torrents` 传感器的 `torrent_info` 属性找到它。
- **`delete_data`**（`boolean`，可选，默认 `false`）：是否同时删除已下载的数据。关闭时，仅移除种子， 数据仍保留在磁盘上。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：移除带有待移除标签的已完成种子

此自动化监听 Transmission 下载完成事件，当种子带有 `Remove` 标签时移除该种子，但保留已下载的数据。

- **触发器**：收到手动事件
  - **事件类型**：`transmission_downloaded_torrent`
- **动作**：Transmission: Remove torrent

<details>
<summary>完成时移除带标签种子的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Remove labeled torrent on completion"
  triggers:
    - trigger: event
      event_type: transmission_downloaded_torrent
  conditions: "{{ 'Remove' in trigger.event.data.labels }}"
    - action: transmission.remove_torrent
      data:
        entry_id: YOUR_TRANSMISSION_ENTRY_ID
        id: "{{ trigger.event.data.id }}"
        delete_data: false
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



- [添加种子](/home-assistant/actions/transmission.add_torrent/)：在 Transmission 中添加一个要下载的新种子。




- [获取种子](/home-assistant/actions/transmission.get_torrents/)：返回 Transmission 中当前的种子。
