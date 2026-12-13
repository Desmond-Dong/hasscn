---
title: 发送位置
action: telegram_bot.send_location
domain: telegram_bot
response: optional
description: 通过 Telegram 机器人向一个或多个聊天发送位置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 发送位置

使用此动作向一个或多个聊天发送位置。Telegram 会将其显示为地图上的一个点。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

从自动化或脚本发送位置：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们在其它对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **Telegram bot: Send location**。
6. 输入 **Latitude** 和 **Longitude**，以及可选的其他选项。
7. 选择发送的目标。
8. 在 **Response variable** 字段中，输入用于存储数据的名称，例如 `location_message`。
9. 选择 **Save**。

此动作不使用标准目标。而是通过以下方式之一选择发送目标：

- 选择一个或多个 **Notify target** 实体。每个实体都已指向特定的 Telegram 机器人和聊天。
- 提供一个 **Config entry ID** 以及一个或多个 **Chat ID**。
- 如果你只有一个机器人且两者都未提供，则默认使用该机器人的第一个聊天。

### UI 中的选项

- **`Notify target`**：要向其发送位置的一个或多个 Telegram 通知实体。每个实体都指向特定的机器人和聊天。
- **`Latitude`**（必需）：要发送的纬度。
- **`Longitude`**（必需）：要发送的经度。
- **`Disable notification`**：静默发送消息。接收者收到通知但没有声音。
- **`Keyboard`**：作为自定义键盘显示的命令行。使用空列表可清除之前设置的键盘。
- **`Inline keyboard`**：显示在消息下方的按钮行，每个按钮链接到回调数据或外部 URL。
- **`Message tag`**：消息发送时添加到 telegram_sent 事件的标签，以便你之后识别它。
- **`Reply to message ID`**：将消息标记为对较早消息的回复，需提供该消息的 ID。
- **`Message thread ID`**：将消息发送到论坛超级群组中的特定主题或话题。
- **`Config entry ID`**：要使用的 Telegram 机器人。如果你有多个机器人，则为必填项。
- **`Chat ID`**：要发送到的一个或多个预先授权的聊天 ID。默认为该机器人第一个允许的聊天。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `telegram_bot.send_location`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: telegram_bot.send_location
  data:
    latitude: 52.0705
    longitude: 4.3007
  response_variable: location_message
```

</details>

### YAML 中的选项

- **`entity_id`**（`[string, list]`，可选）：要向其发送位置的一个或多个 Telegram 通知实体。每个实体都指向特定的机器人和聊天。
- **`latitude`**（`float`，必需）：要发送的纬度。
- **`longitude`**（`float`，必需）：要发送的经度。
- **`disable_notification`**（`boolean`，可选，默认 `false`）：静默发送消息。接收者收到通知但没有声音。
- **`keyboard`**（`list`，可选）：作为自定义键盘显示的命令行。使用空列表可清除之前设置的键盘。
- **`inline_keyboard`**（`list`，可选）：显示在消息下方的按钮行，每个按钮链接到回调数据或外部 URL。
- **`message_tag`**（`string`，可选）：消息发送时添加到 telegram_sent 事件的标签，以便你之后识别它。
- **`reply_to_message_id`**（`integer`，可选）：将消息标记为对较早消息的回复，需提供该消息的 ID。
- **`message_thread_id`**（`integer`，可选）：将消息发送到论坛超级群组中的特定主题或话题。
- **`config_entry_id`**（`string`，可选）：要使用的 Telegram 机器人。如果你有多个机器人，则为必填项。
- **`chat_id`**（`[integer, list]`，可选）：要发送到的一个或多个预先授权的聊天 ID。默认为该机器人第一个允许的聊天。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

位置发送后，该动作会返回一个 `chats` 列表。每一项描述一条已送达的消息：

- `chat_id`：消息发送到的聊天。
- `message_id`：已发送消息的 ID。之后可用它来编辑或删除该消息。
- `entity_id`：发送该消息的通知实体。

一个响应示例如下所示：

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
