---
title: 处理对话
action: conversation.process
domain: conversation
response: optional
description: 将文本发送给对话代理进行处理。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - conversation.reload
search: false
---

# 处理对话

**处理对话**动作会将一行文本发送给对话代理（conversation agent），由它进行解析并执行操作，就像对您的助手说出或输入一条命令一样。

当您设置中的其他部分产生了希望 Home Assistant 执行的文本时，这会非常有用。例如，您可以将从聊天集成收到的消息转发给您的助手，或者用模板构建一句话来驱动自动化。

此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中向对话代理发送文本：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **处理对话**。
6. 输入要处理的 **文本**。可选地，选择一个 **代理**、一种 **语言** 和一个 **对话 ID**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

- **`Text`**（必需）：要发送给对话代理的文本。
- **`Agent`**（可选）：用于处理您请求的对话代理。对话代理是您助手的大脑，它负责处理传入的文本。留空时将使用默认代理。
- **`Language`**（可选）：文本的语言。留空时将使用服务器语言。
- **`Conversation ID`**（可选）：新对话或之前对话的 ID。提供之前的 ID 可以继续该对话，提供新的 ID 则开始一个全新对话。关于对话持续多长时间以及谁可以继续对话，请参阅[须知](#good-to-know)。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `conversation.process`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: conversation.process
  data:
    text: "Turn on the kitchen lights"
```

</details>

这会将文本发送给默认的对话代理，由它执行操作。

### YAML 中的选项

- **`text`**（`string`，必需）：要发送给对话代理的文本。
- **`agent_id`**（`string`，可选）：用于处理您请求的对话代理。对话代理是您助手的大脑，它负责 处理传入的文本。留空时将使用默认代理。
- **`language`**（`string`，可选）：文本的语言。留空时将使用服务器语言。
- **`conversation_id`**（`string`，可选）：新对话或之前对话的 ID。提供之前的 ID 可以继续该对话， 提供新的 ID 则开始一个全新对话。关于对话持续多长时间以及 谁可以继续对话，请参阅[须知](#good-to-know)。

## 响应数据

此动作可以返回数据。响应变量是可选的。如果设置了它，可以在同一自动化或脚本的后续步骤中使用这些数据。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

当您将结果存储在响应变量中时，此动作会返回对话代理的响应，包括语音回复和意图的结果。该响应的结构与 [`/api/conversation/process` API](https://contributors.home-assistant.io/core/internals/conversation-api/#the-response) 相同。

回复文本随后可通过 `{{ agent_response.response.speech.plain.speech }}` 获取。下面的自动化展示了如何捕获此回复并将其发送回聊天。

## 须知

- 对话在 5 分钟无活动后结束。之后，使用相同的对话 ID 将开始一个新对话。
- 如果您在登录自己账户的情况下开始对话，则只有您的账户可以继续该对话。
- 如果对话由自动化启动，则任何自动化都可以继续它，但您的账户不能。
- 如果您自己启动脚本，它算作您的账户；如果由自动化启动，则算作自动化。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：用您的助手回复聊天消息

当来自聊天集成的消息到达时，将其文本转发给对话代理，然后将代理的语音回复发送回聊天。这可以在单个自动化中处理消息并使用响应。

- **触发器**：收到手动事件
  - **事件类型**：`chat_message_received`
- **动作**：处理对话
  - **文本**：`{{ trigger.event.data.message }}`
  - **响应变量**：`agent_response`
- **动作**：发送通知消息
  - **目标**：My chat
  - **消息**：`{{ agent_response.response.speech.plain.speech }}`

<details>
<summary>回复收到消息的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Reply to received chat message"
  triggers:
    - trigger: event
      event_type: chat_message_received
  actions:
    - action: conversation.process
      data:
        text: "{{ trigger.event.data.message }}"
      response_variable: agent_response
    - action: notify.send_message
      target:
        entity_id: notify.my_chat
      data:
        message: "{{ agent_response.response.speech.plain.speech }}"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [重新加载对话代理](/home-assistant/actions/conversation.reload/)：重新加载对话代理的意图配置。
