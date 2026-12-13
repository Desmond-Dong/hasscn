---
title: 移动邮件
action: imap.move
domain: imap
description: 将一封 IMAP 邮件移动到另一个文件夹。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - imap.seen
  - imap.delete
  - imap.fetch
search: false
---

# 移动邮件

**IMAP: 移动邮件**动作会将您 IMAP 服务器上的一封邮件移动到另一个文件夹，并可选择同时将其标记为已读。它旨在在 `imap_content` 事件之后的自动化中运行，使用事件数据中的条目和邮件 `uid`。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create** 开始新建一个。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **IMAP: 移动邮件**。
6. 选择 **Config entry**，提供邮件的 **UID**，并设置 **Target folder**。
7. 选择 **Save**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签，而是让您选择 IMAP 配置条目。

### UI 中的选项

- **`Config entry`**：包含该邮件的 IMAP 配置条目。
- **`UID`**：要移动的邮件的 UID。您可以在该邮件的事件数据中找到它。
- **`Target folder`**：要将邮件移动到的文件夹名称，例如 `INBOX/Trash`，在较旧的系统上为 `INBOX.Trash`。
- **`Seen`**（可选）：在移动邮件时将其标记为已读。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `imap.move`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: imap.move
  data:
    entry: 91fadb3617c5a3ea692aeb62d92aa869
    uid: "{{ trigger.event.data['uid'] }}"
    target_folder: "INBOX.Trash"
```

</details>

这会将来自触发事件的邮件移动到 `INBOX.Trash` 文件夹。

### YAML 中的选项

- **`entry`**（`string`，必需）：包含该邮件的 IMAP 配置条目的 ID。在 UI 模式下，您可以从列表中选择该条目。在 YAML 模式下，您需要找到条目 ID。
- **`uid`**（`string`，必需）：要移动的邮件的 UID。您可以在该邮件的事件数据中找到它。
- **`target_folder`**（`string`，必需）：要将邮件移动到的文件夹名称，例如 `INBOX/Trash`，在较旧的系统上为 `INBOX.Trash`。
- **`seen`**（`boolean`，可选，默认 `false`）：在移动邮件时将其标记为已读。

## 背景知识

- 请为您的邮件服务器使用正确的 IMAP 文件夹分隔符。常见的分隔符有：
  - Gmail：`/`
  - Dovecot：`.`（但通常是 `/`）
  - Courier IMAP：`.`
  - Cyrus IMAP：`/`
  - Microsoft Exchange：`/`
  - Zimbra：`/`
  - Yahoo Mail：`/`
- 当您有多个 IMAP 配置条目时，请按 `entry` 过滤触发事件，以便处理正确的邮件。
- 被移动的邮件不一定总能恢复。在使用此动作之前，请确保您的触发器和过滤设置正确。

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



- [将邮件标记为已读](/home-assistant/actions/imap.seen/)：将 IMAP 电子邮件标记为已读（seen）。




- [删除邮件](/home-assistant/actions/imap.delete/)：删除一封 IMAP 电子邮件。




- [获取邮件](/home-assistant/actions/imap.fetch/)：获取 IMAP 邮件消息的文本正文和部分元数据。
