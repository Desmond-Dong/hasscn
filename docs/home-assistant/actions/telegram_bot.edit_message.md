---
title: 编辑消息
action: telegram_bot.edit_message
domain: telegram_bot
description: 编辑 Telegram 机器人之前发送的消息的文本。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 编辑消息

使用此动作来更改你的 Telegram 机器人之前发送的消息的文本。你需要知道要编辑的消息的 ID。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中编辑消息：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Telegram bot: Edit message**。
6. 输入 **消息 ID** 和新的 **消息**，以及可选的其他选项。
7. 选择消息所在的位置，然后选择 **保存**。

此动作不使用标准目标。相反，你可以通过以下方式之一指向要编辑的消息：

- 选择一个指向持有该消息的机器人和聊天的 **通知目标** 实体（entity）。
- 提供 **配置条目 ID** 以及该聊天的 **聊天 ID**。
- 如果你只有一个机器人且两者都未提供，则默认使用机器人的第一个聊天。

### UI 中的选项

- **`Notify target`**：一个或多个指向持有该消息的机器人和聊天的 Telegram 通知实体。
- **`Message ID`**（必需）：要编辑的消息的 ID。你也可以使用 last 来指向最近发送的消息。
- **`Message`**（必需）：消息的新内容。
- **`Title`**：显示在消息上方的可选标题。
- **`Parse mode`**：如何解释消息文本中的格式。可选值为 html、markdown、markdownv2 或 plain_text。
- **`Disable web page preview`**：禁用消息中链接的链接预览。
- **`Inline keyboard`**：显示在消息下方的按钮行，每个按钮都关联到回调数据或外部 URL。
- **`Config entry ID`**：要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。
- **`Chat ID`**：消息所在的预先授权的聊天 ID。默认为机器人的第一个允许的聊天。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `telegram_bot.edit_message`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: telegram_bot.edit_message
  data:
    message_id: last
    message: The garage door has been closed again.
```

</details>

### YAML 中的选项

- **`entity_id`**（`[string, list]`，可选）：一个或多个指向持有该消息的机器人和聊天的 Telegram 通知实体。
- **`message_id`**（`[integer, string]`，必需）：要编辑的消息的 ID。你也可以使用 last 来指向最近发送的消息。
- **`message`**（`string`，必需）：消息的新内容。
- **`title`**（`string`，可选）：显示在消息上方的可选标题。
- **`parse_mode`**（`string`，可选）：如何解释消息文本中的格式。可选值为 html、markdown、markdownv2 或 plain_text。
- **`disable_web_page_preview`**（`boolean`，可选，默认 `false`）：禁用消息中链接的链接预览。
- **`inline_keyboard`**（`list`，可选）：显示在消息下方的按钮行，每个按钮都关联到回调数据或外部 URL。
- **`config_entry_id`**（`string`，可选）：要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。
- **`chat_id`**（`integer`，可选）：消息所在的预先授权的聊天 ID。默认为机器人的第一个允许的聊天。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
