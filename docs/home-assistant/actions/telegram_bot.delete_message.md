---
title: 删除消息
action: telegram_bot.delete_message
domain: telegram_bot
description: 删除 Telegram 机器人此前发送的一条消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 删除消息

使用此操作可移除你的 Telegram 机器人此前发送的消息。你需要想要删除的消息的 ID。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中删除消息：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Telegram 机器人：删除消息**。
6. 输入 **消息 ID**。
7. 选择消息所在的位置，然后选择 **保存**。

此操作不使用标准目标。相反，你可以通过以下方式之一指向想要删除的消息：

- 选择一个 **通知目标** 实体，它指向持有该消息的机器人和聊天。
- 提供 **配置条目 ID** 以及该聊天的 **聊天 ID**。
- 如果你只有一个机器人且两者都不提供，则默认使用该机器人的第一个聊天。

### UI 中的选项

- **`Notify target`**：指向持有该消息的机器人和聊天的一个或多个 Telegram 通知实体。
- **`Message ID`**（必需）：要删除的消息的 ID。你也可以使用 last 来指定最近发送的消息。
- **`Config entry ID`**：要使用的 Telegram 机器人。如果你有多个机器人，则为必填项。
- **`Chat ID`**：消息所在的已预先授权的聊天 ID。默认为该机器人第一个允许的聊天。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此操作引用为 `telegram_bot.delete_message`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: telegram_bot.delete_message
  data:
    message_id: last
```

</details>

### YAML 中的选项

- **`entity_id`**（`[string, list]`，可选）：指向持有该消息的机器人和聊天的一个或多个 Telegram 通知实体。
- **`message_id`**（`[integer, string]`，必需）：要删除的消息的 ID。你也可以使用 last 来指定最近发送的消息。
- **`config_entry_id`**（`string`，可选）：要使用的 Telegram 机器人。如果你有多个机器人，则为必填项。
- **`chat_id`**（`integer`，可选）：消息所在的已预先授权的聊天 ID。默认为该机器人第一个允许的聊天。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
