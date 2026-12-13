---
title: 播报短语
action: elkm1.speak_phrase
domain: elkm1
description: 在 Elk-M1 面板上播报预定义的短语。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - elkm1.speak_word
  - elkm1.alarm_display_message
search: false
---

# 播报短语

**Elk-M1 Control: Speak phrase**（播报短语）动作通过 Elk-M1 面板的语音输出播放其内置短语之一。

当您希望自动化大声播报某些内容时，例如语音警报或状态消息，此功能非常有用。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。如果您有多个 Elk-M1 面板，请使用 **Prefix**（前缀）选项来选择由哪个面板播报。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中播报短语：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Speak phrase**。
6. 输入要播报的 **短语编号**。如果您有多个面板，还需输入 **前缀**。
7. 选择 **保存**。

### 用户界面中的选项

- **`Phrase number`**（必需）：要播报的短语编号，范围为 0 到 999。
- **`Prefix`**（可选）：当您配置了多个 Elk-M1 面板时，用于标识由哪个面板播报的前缀。如果您只有一个面板，请留空。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `elkm1.speak_phrase`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: elkm1.speak_phrase
  data:
    number: 42
```

</details>

这将在面板上播报编号为 `42` 的短语。

### YAML 中的选项

- **`number`**（`integer`，必需）：要播报的短语编号，范围为 0 到 999。
- **`prefix`**（`string`，可选）：当您配置了多个 Elk-M1 面板时，用于标识由哪个面板播报的前缀。 如果您只有一个面板，请留空。

## 了解更多

- 可用短语列表定义在 ElkM1 ASCII Protocol 文档中。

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



- [播报单词](/home-assistant/actions/elkm1.speak_word/)：在 Elk-M1 面板上播报预定义的单词。




- [警报显示消息](/home-assistant/actions/elkm1.alarm_display_message/)：在 Elk-M1 区域的键盘上显示一条文本消息。
