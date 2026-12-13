---
title: 发送动画
action: telegram_bot.send_animation
domain: telegram_bot
response: optional
description: 通过 Telegram 机器人向一个或多个聊天发送动画。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 发送动画

使用此动作将动画从您的 Telegram 机器人发送到一个或多个聊天。您可以指定远程 URL 或本地文件，并添加说明文字。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送动画：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Telegram bot: Send animation**。
6. 输入动画的 **URL** 或 **文件**，以及可选的 **说明文字** 和其他选项。
7. 选择发送到哪里。
8. 在 **响应变量** 字段中，输入一个名称来存储数据，例如 `animation_message`。
9. 选择 **保存**。

此动作不使用标准目标。相反，您可以通过以下方式之一选择发送位置：

- 选择一个或多个 **通知目标** 实体。每个实体已指向特定的 Telegram 机器人和聊天。
- 提供 **配置条目 ID** 以及一个或多个 **聊天 ID**。
- 如果您只有一个机器人且两者都未提供，则默认使用机器人的第一个聊天。

### UI 中的选项

- **`Notify target`**：用于发送动画的一个或多个 Telegram 通知实体。每个实体指向特定的机器人和聊天。
- **`URL`**：无声音的 GIF 或 H.264/MPEG-4 AVC 视频的远程路径。
- **`File`**：无声音的 GIF 或 H.264/MPEG-4 AVC 视频的本地路径。
- **`Caption`**：随动画显示的说明文字。
- **`Verify SSL`**：从 HTTPS URL 下载时检查服务器的 SSL 证书。默认启用。
- **`Authentication method`**：URL 的身份验证方法。可以是 basic、digest 或 bearer_token 之一。
- **`Username`**：需要 basic 或 digest 身份验证的 URL 的用户名。
- **`Password`**：需要身份验证的 URL 的密码或 bearer 令牌。
- **`Parse mode`**：如何解释说明文字中的格式。可以是 html、markdown、markdownv2 或 plain_text 之一。
- **`Disable notification`**：静默发送消息。接收者会收到无声音的通知。
- **`Keyboard`**：显示为自定义键盘的命令行。使用空列表可清除之前设置的键盘。
- **`Inline keyboard`**：显示在消息下方的按钮行，每个按钮链接到回调数据或外部 URL。
- **`Message tag`**：消息发送时添加到 telegram_sent 事件的标签，以便您以后识别它。
- **`Reply to message ID`**：通过其 ID 将消息标记为对较早消息的回复。
- **`Message thread ID`**：将消息发送到论坛超级群组中的特定话题或主题。
- **`Config entry ID`**：要使用的 Telegram 机器人。如果您有多个机器人，则为必填项。
- **`Chat ID`**：要发送到的一个或多个预先授权的聊天 ID。默认为机器人允许的第一个聊天。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `telegram_bot.send_animation`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: telegram_bot.send_animation
  data:
    url: http://example.org/path/to/the/animation.gif
    caption: My animation
  response_variable: animation_message
```

</details>

### YAML 中的选项

- **`entity_id`**（`[string, list]`，可选）：用于发送动画的一个或多个 Telegram 通知实体。每个实体指向特定的机器人和聊天。
- **`url`**（`string`，可选）：无声音的 GIF 或 H.264/MPEG-4 AVC 视频的远程路径。
- **`file`**（`string`，可选）：无声音的 GIF 或 H.264/MPEG-4 AVC 视频的本地路径。
- **`caption`**（`string`，可选）：随动画显示的说明文字。
- **`verify_ssl`**（`boolean`，可选，默认 `true`）：从 HTTPS URL 下载时检查服务器的 SSL 证书。
- **`authentication`**（`string`，可选）：URL 的身份验证方法。可以是 basic、digest 或 bearer_token 之一。
- **`username`**（`string`，可选）：需要 basic 或 digest 身份验证的 URL 的用户名。
- **`password`**（`string`，可选）：需要身份验证的 URL 的密码或 bearer 令牌。
- **`parse_mode`**（`string`，可选）：如何解释说明文字中的格式。可以是 html、markdown、markdownv2 或 plain_text 之一。
- **`disable_notification`**（`boolean`，可选，默认 `false`）：静默发送消息。接收者会收到无声音的通知。
- **`keyboard`**（`list`，可选）：显示为自定义键盘的命令行。使用空列表可清除之前设置的键盘。
- **`inline_keyboard`**（`list`，可选）：显示在消息下方的按钮行，每个按钮链接到回调数据或外部 URL。
- **`message_tag`**（`string`，可选）：消息发送时添加到 telegram_sent 事件的标签，以便您以后识别它。
- **`reply_to_message_id`**（`integer`，可选）：通过其 ID 将消息标记为对较早消息的回复。
- **`message_thread_id`**（`integer`，可选）：将消息发送到论坛超级群组中的特定话题或主题。
- **`config_entry_id`**（`string`，可选）：要使用的 Telegram 机器人。如果您有多个机器人，则为必填项。
- **`chat_id`**（`[integer, list]`，可选）：要发送到的一个或多个预先授权的聊天 ID。默认为机器人允许的第一个聊天。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

动画发送后，该动作会返回一个 `chats` 列表。每一项描述一条已发送的消息：

- `chat_id`：消息发送到的聊天。
- `message_id`：已发送消息的 ID。以后可用它来编辑或删除该消息。
- `entity_id`：发送该消息的通知实体。

响应示例如下：

```yaml
chats:
  - chat_id: 1234567890
    message_id: 100
    entity_id: notify.telegram_bot_chat
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
