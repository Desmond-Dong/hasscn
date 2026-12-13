---
title: 设置对话响应
action: set_conversation_response
domain: built_in
description: 设置当某句话启动自动化时，Assist 说什么或显示什么。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 设置对话响应

使用此动作可以设置当语音命令或某句话启动自动化时，Assist 说什么或显示什么。配合[句子触发器](/home-assistant/triggers/conversation/)使用，它可以回答自定义命令。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您填写几个选项并保存。 无需 YAML 知识。

在自动化中设置响应：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开带有句子触发器的自动化。
2. 在**然后执行**部分，选择**添加动作**。
3. 搜索并选择**设置对话响应**。
4. 在**设置对话响应**中，输入响应内容。你可以使用模板，例如包含某个实体的状态。
5. 选择**保存**。

### 界面中的选项

- **`Set conversation response`**（必需）：Assist 说什么或显示什么。可以是模板。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，使用 `set_conversation_response` 并提供响应内容。响应可以是模板：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  - variables:
      my_var: "123"
  - set_conversation_response: "{{ 'Testing ' ~ my_var }}"
```

</details>

此示例将响应 "Testing 123"。

要清除之前步骤设置的响应，请将其设为空：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  set_conversation_response:
```

</details>

### YAML 中的选项

- **`set_conversation_response`**（`template`，必需）：Assist 说什么或显示什么。可以是模板。要清除之前步骤设置的响应，请将其留空。

## 了解更多

- Assist 会在自动化完成时使用该响应。如果自动化多次设置响应，则使用最后一次设置的。
- 如果自动化不是从对话启动的，例如由时间触发器启动，则不会使用该响应。
- 请在自动化本身中设置响应。如果自动化运行脚本，脚本设置的响应不会传递给 Assist。要使用脚本中的数据，请让脚本通过 **Stop** [返回响应](/home-assistant/building-blocks/stop/#examples)，然后在自动化的**设置对话响应**中使用该数据。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：回答车库门是否打开

当你询问 Assist “车库门开了吗？”时，此自动化会以车库门的当前状态进行回答，例如“车库门是关闭的。”

- **触发器**：句子
  - **句子**：`Is the garage door open`
- **动作**：设置对话响应
  - **设置对话响应**：`The garage door is {{ states('cover.garage_door') }}.`

<details>
<summary>YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Answer whether the garage door is open"
  triggers:
    - trigger: conversation
      command: "Is the garage door open"
  actions:
    - set_conversation_response: >
        The garage door is {{ states('cover.garage_door') }}.
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
