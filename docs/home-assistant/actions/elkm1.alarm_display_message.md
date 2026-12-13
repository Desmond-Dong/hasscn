---
title: 警报显示消息
action: elkm1.alarm_display_message
domain: elkm1
description: 在 Elk-M1 区域的键盘上显示一条文本消息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - elkm1.speak_phrase
  - elkm1.speak_word
search: false
---

# 警报显示消息

**Elk-M1 Control: Alarm display message** 动作会在 Elk-M1 区域的键盘上显示最多两行文本。你可以控制消息在屏幕上停留的时长、键盘是否发出提示音，以及消息如何被清除。

当你希望自动化在键盘上留下一条备注时，这很有用，例如提醒、状态消息或回家欢迎语。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 alarm_control_panel 实体 运行动作。

- **实体**：一个特定的 alarm_control_panel 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 alarm_control_panel 实体。
- **区域**：某个房间或区域中的所有 alarm_control_panel 实体。
- **楼层**：某个楼层上的所有 alarm_control_panel 实体。
- **标签**：共享某个标签的所有 alarm_control_panel 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 alarm_control_panel 实体。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中显示消息：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你要设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **Elk-M1 Control: Alarm display message**。
6. 选择 Elk-M1 区域，然后输入消息文本和任何选项。
7. 选择 **Save**。

### UI 中的选项

- **`Line 1`**（可选）：第一行最多 16 个字符的文本。更长的文本会被截断。
- **`Line 2`**（可选）：第二行最多 16 个字符的文本。更长的文本会被截断。
- **`Clear`**（可选）：消息如何被清除：`0` 清除消息，`1` 使用 `*` 键清除消息，`2` 显示直到超时。
- **`Beep`**（可选）：显示消息时键盘是否发出提示音。
- **`Timeout`**（可选）：显示消息的时长，以秒为单位。使用 `0` 表示永久显示。最大值为 65535。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `elkm1.alarm_display_message`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: elkm1.alarm_display_message
  target:
    entity_id: alarm_control_panel.home
  data:
    line1: "Welcome home"
    line2: "Have a great day"
```

</details>

这会在该区域的键盘上显示两行消息，直到超时。

### YAML 中的选项

- **`line1`**（`string`，可选）：第一行最多 16 个字符的文本。更长的文本会被截断。
- **`line2`**（`string`，可选）：第二行最多 16 个字符的文本。更长的文本会被截断。
- **`clear`**（`integer`，可选，默认 `2`）：消息如何被清除：`0` 清除消息，`1` 使用 `*` 键清除 消息，`2` 显示直到超时。
- **`beep`**（`boolean`，可选，默认 `false`）：显示消息时键盘是否发出提示音。
- **`timeout`**（`integer`，可选，默认 `0`）：显示消息的时长，以秒为单位。使用 `0` 表示永久显示。最大值为 65535。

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




- [播报单词](/home-assistant/actions/elkm1.speak_word/)：在 Elk-M1 面板上播报预定义的单词。
