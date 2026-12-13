---
title: 获取消息部分
action: imap.fetch_part
domain: imap
response: required
description: 从 IMAP 电子邮件消息中获取单个部分或附件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - imap.fetch
  - imap.seen
  - imap.move
search: false
---

# 获取消息部分

**IMAP：获取消息部分** 动作会从 IMAP 服务器上的电子邮件消息中获取单个部分或附件。使用它可以检索你通过[获取消息](/home-assistant/actions/imap.fetch/)动作或在 `imap_content` 事件数据中找到的特定部分（例如附件）的内容。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建** 以开始新建一个。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **IMAP：获取消息部分**。
6. 选择 **配置条目**，提供消息 **UID**，并设置 **部分** 索引。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `message_part`。
8. 选择 **保存**。

此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。相反，你选择 IMAP 配置条目。

### 界面中的选项

- **`配置条目`**：保存消息的 IMAP 配置条目。
- **`UID`**：要从中获取消息的 UID。你可以在消息的事件数据中找到它。
- **`部分`**：要获取的消息部分的索引。使用消息事件数据中或获取消息动作中的部分信息。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `imap.fetch_part`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: imap.fetch_part
  data:
    entry: 91fadb3617c5a3ea692aeb62d92aa869
    uid: "{{ trigger.event.data['uid'] }}"
    part: "1"
  response_variable: message_part
```

</details>

这会获取消息的部分 `1`，并将其存储在 `message_part` 响应变量中。

### YAML 中的选项

- **`entry`**（`string`，必需）：保存消息的 IMAP 配置条目的 ID。在界面模式下，你可以从列表中选择条目。在 YAML 模式下，你需要找到条目 ID。
- **`uid`**（`string`，必需）：要从中获取消息的 UID。你可以在消息的事件数据中找到它。
- **`part`**（`string`，必需）：要获取的消息部分的索引。使用消息事件数据中或获取消息动作中的部分信息。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含以下字段：

- `part_data`：获取到的消息部分的编码数据。
- `content_type`：该部分的 MIME 内容类型，例如 `image/jpeg`。
- `content_transfer_encoding`：`part_data` 中数据的编码。
- `filename`：当该部分是附件时，它的文件名。未设置文件名时为 `null`。
- `uid`：消息的 UID。
- `part`：部分索引。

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



- [获取邮件](/home-assistant/actions/imap.fetch/)：获取 IMAP 邮件消息的文本正文和部分元数据。




- [将邮件标记为已读](/home-assistant/actions/imap.seen/)：将 IMAP 电子邮件标记为已读（seen）。




- [移动邮件](/home-assistant/actions/imap.move/)：将一封 IMAP 邮件移动到另一个文件夹。
