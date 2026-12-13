---
title: 应答回调查询
action: telegram_bot.answer_callback_query
domain: telegram_bot
description: 应答在 Telegram 内联键盘上按下按钮的操作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 应答回调查询

当有人按下内联键盘上的按钮时，使用此动作进行应答。应答会以聊天顶部的简短通知或弹出式提醒的形式显示。Telegram 会在 `telegram_callback` 事件中包含回调查询 ID，因此你通常由该事件触发的自动化来应答。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本应答回调查询：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Telegram bot: Answer callback query**。
6. 输入 **消息** 和 **回调查询 ID**，以及可选的其他选项。
7. 选择 **保存**。

如果你有多个 Telegram 机器人，请设置 **配置条目 ID** 来选择由哪个机器人应答。只有一个机器人时，可以留空。

### UI 中的选项

- **`Message`**（必需）：要向按下按钮的人显示的文本。
- **`Callback query ID`**（必需）：要应答的回调查询的 ID。它来自 telegram_callback 事件。
- **`Show alert`**：将消息显示为弹出式提醒，而不是简短通知。
- **`Config entry ID`**：要使用的 Telegram 机器人。如果有多个机器人，则为必填项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `telegram_bot.answer_callback_query`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: telegram_bot.answer_callback_query
  data:
    message: "OK, I'm on it!"
    callback_query_id: "{{ trigger.event.data.id }}"
```

</details>

### YAML 中的选项

- **`message`**（`string`，必需）：要向按下按钮的人显示的文本。
- **`callback_query_id`**（`integer`，必需）：要应答的回调查询的 ID。它来自 telegram_callback 事件。
- **`show_alert`**（`boolean`，可选，默认 `false`）：将消息显示为弹出式提醒，而不是简短通知。
- **`config_entry_id`**（`string`，可选）：要使用的 Telegram 机器人。如果有多个机器人，则为必填项。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
