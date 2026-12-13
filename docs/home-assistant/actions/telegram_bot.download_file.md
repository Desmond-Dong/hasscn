---
title: 下载文件
action: telegram_bot.download_file
domain: telegram_bot
response: optional
description: 将由 Telegram 机器人接收的文件下载到本地存储。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 下载文件

使用此动作可将他人发送到你的 Telegram 机器人的文件（例如照片或文档）保存到你的 Home Assistant 存储中。你需要文件 ID，Telegram 会在收到的消息事件中包含该 ID。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中下载文件：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **则执行** 部分中，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Telegram bot: 下载文件**。
6. 输入 **文件 ID**，并可选填写 **目录路径** 和 **文件名**。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `downloaded_file`。
8. 选择 **保存**。

如果你有多个 Telegram 机器人，请设置 **配置条目 ID** 以选择由哪个机器人下载文件。只有一个机器人时，可以将其留空。

### 界面中的选项

- **`File ID`**（必需）：要下载的文件的 ID。它来自收到的消息事件。
- **`Directory path`**：用于保存文件的本地目录。默认为 Home Assistant 配置目录中的 telegram_bot 目录。
- **`File name`**：保存文件时使用的名称。默认为原始文件名。
- **`Config entry ID`**：要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `telegram_bot.download_file`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: telegram_bot.download_file
  data:
    file_id: "{{ trigger.event.data.document.file_id }}"
  response_variable: downloaded_file
```

</details>

### YAML 中的选项

- **`file_id`**（`string`，必需）：要下载的文件的 ID。它来自收到的消息事件。
- **`directory_path`**（`string`，可选）：用于保存文件的本地目录。默认为 Home Assistant 配置目录中的 telegram_bot 目录。
- **`file_name`**（`string`，可选）：保存文件时使用的名称。默认为原始文件名。
- **`config_entry_id`**（`string`，可选）：要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

文件下载完成后，该动作会返回其保存到的本地路径：

- `file_path`：已下载文件的完整路径。

示例响应如下所示：

```yaml
file_path: /config/telegram_bot/my_downloaded_file
```

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
