---
title: 获取邮件
action: imap.fetch
domain: imap
response: required
description: 获取 IMAP 邮件消息的文本正文和部分元数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - imap.fetch_part
  - imap.seen
  - imap.move
search: false
---

# 获取邮件

**IMAP: 获取邮件**动作会获取 IMAP 服务器上一封邮件的文本正文，并返回消息内部各部分的元数据。与 `imap_content` 事件不同，返回的文本不受大小限制。

此动作旨在在 `imap_content` 事件之后运行，使用事件数据中的条目和消息 `uid`。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create** 开始创建新的。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **IMAP: 获取邮件**。
6. 选择 **Config entry** 并提供消息的 **UID**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `message`。
8. 选择 **Save**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。相反，您需要选择 IMAP 配置条目。

### UI 中的选项

- **`Config entry`**：存放该消息的 IMAP 配置条目。
- **`UID`**：要获取的消息的 UID。您可以在消息的事件数据中找到它。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `imap.fetch`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: imap.fetch
  data:
    entry: 91fadb3617c5a3ea692aeb62d92aa869
    uid: "{{ trigger.event.data['uid'] }}"
  response_variable: message
```

</details>

这会从触发事件中获取消息，并将其存储在 `message` 响应变量中。

### YAML 中的选项

- **`entry`**（`string`，必需）：存放该消息的 IMAP 配置条目的 ID。在 UI 模式下，您可以从列表中选择该条目。在 YAML 模式下，您需要找到条目 ID。
- **`uid`**（`string`，必需）：要获取的消息的 UID。您可以在消息的事件数据中找到它。

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应包含以下字段：

- `text`：所获取邮件的纯文本版本。
- `subject`：所获取邮件的主题。
- `sender`：发件人的电子邮件地址。
- `uid`：消息的 UID。
- `parts`：一个字典，包含多部分消息中可用部分的元数据。每个键都是一个部分索引，您可以将其传递给[获取邮件部分](/home-assistant/actions/imap.fetch_part/)动作。每个部分包含其 `content_type`、`content_transfer_encoding`，以及（如果已设置）其 `filename`。
- `date`：所获取邮件的日期。

多部分消息的 `parts` 数据示例如下：

```json
{
  "0,0": {
    "content_type": "text/plain",
    "content_transfer_encoding": "7bit"
  },
  "0,1": {
    "content_type": "text/html",
    "content_transfer_encoding": "7bit"
  },
  "1": {
    "content_type": "text/plain",
    "filename": "Text attachment content.txt",
    "content_transfer_encoding": "base64"
  }
}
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



- [获取消息部分](/home-assistant/actions/imap.fetch_part/)：从 IMAP 电子邮件消息中获取单个部分或附件。




- [将邮件标记为已读](/home-assistant/actions/imap.seen/)：将 IMAP 电子邮件标记为已读（seen）。




- [移动邮件](/home-assistant/actions/imap.move/)：将一封 IMAP 邮件移动到另一个文件夹。
