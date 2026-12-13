---
title: 电源命令
action: system_bridge.power_command
domain: system_bridge
response: optional
description: 向 System Bridge 服务器发送电源命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - system_bridge.send_keypress
  - system_bridge.send_text
search: false
---

# 电源命令

**System Bridge：电源命令** 动作会向 System Bridge 服务器发送电源命令，例如使其休眠、锁定或关机。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送电源命令：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **System Bridge：电源命令**。
6. 选择 **Bridge** 服务器以及要发送的 **命令**。
7. 选择 **保存**。

此动作不支持目标。在界面中，您通过 **Bridge** 字段选择 System Bridge 服务器，而不是选择区域、设备、实体或标签。

### 界面中的选项

- **`Bridge`**（必需）：要通信的 System Bridge 服务器。
- **`Command`**（必需）：要发送的电源命令。为 hibernate、lock、logout、restart、shutdown 或 sleep 之一。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `system_bridge.power_command`。将结果存储在响应变量中，以便在后续步骤中使用：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: system_bridge.power_command
  data:
    bridge: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    command: sleep
  response_variable: result
```

</details>

### YAML 中的选项

- **`bridge`**（`string`，必需）：要通信的 System Bridge 服务器的设备 ID。
- **`command`**（`string`，必需）：要发送的电源命令。为 `hibernate`、`lock`、`logout`、 `restart`、`shutdown` 或 `sleep` 之一。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

响应会确认已发送的命令，并包含以下字段：

- `id`：请求的 ID。
- `type`：结果类型，例如 `POWER_SLEEPING`。
- `data`：随结果返回的任何附加数据。
- `message`：人类可读的结果消息。

响应示例大致如下：

```yaml
id: abc123
type: POWER_SLEEPING
data:
message: Sleeping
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



- [发送键盘按键](/home-assistant/actions/system_bridge.send_keypress/)：向 System Bridge 服务器发送键盘按键。




- [发送键盘文本](/home-assistant/actions/system_bridge.send_text/)：发送文本，让 System Bridge 服务器进行输入。
