---
title: 播报单词
action: elkm1.speak_word
domain: elkm1
description: 在 Elk-M1 面板上播报预定义的单词。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - elkm1.speak_phrase
  - elkm1.alarm_display_message
search: false
---

# 播报单词

**Elk-M1 Control: Speak word** 动作通过 Elk-M1 面板的语音输出播放其内置单词之一。

当您希望自动化（automation）大声说出一个单词，或者逐个单词地构建一段语音消息时，此功能非常有用。

此动作不支持目标。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label）。如果您有多个 Elk-M1 面板，请使用 **Prefix** 选项来选择由哪个面板进行播报。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本（script）中播报单词：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Speak word**。
6. 输入要播报的 **Word number**。如果您有多个面板，还需输入 **Prefix**。
7. 选择 **Save**。

### 用户界面中的选项

- **`Word number`**（必需）：要播报的单词编号，范围为 0 到 999。
- **`Prefix`**（可选）：当您配置了多个 Elk-M1 面板时，用于标识由哪个面板播报的前缀。如果只有一个面板，请留空。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `elkm1.speak_word`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: elkm1.speak_word
  data:
    number: 142
```

</details>

这将在面板上播报编号为 `142` 的单词。

### YAML 中的选项

- **`number`**（`integer`，必需）：要播报的单词编号，范围为 0 到 999。
- **`prefix`**（`string`，可选）：当您配置了多个 Elk-M1 面板时，用于标识由哪个面板播报的前缀。 如果只有一个面板，请留空。

## 相关信息

- 可用单词列表定义在 ElkM1 ASCII Protocol 文档中。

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



- [播报短语](/home-assistant/actions/elkm1.speak_phrase/)：在 Elk-M1 面板上播报预定义的短语。




- [警报显示消息](/home-assistant/actions/elkm1.alarm_display_message/)：在 Elk-M1 区域的键盘上显示一条文本消息。
