---
title: 选择 HDMI 输出
action: media_player.onkyo_select_hdmi_output
domain: onkyo
description: 切换 Onkyo、Integra 或 Pioneer 功放上正在使用的 HDMI 输出。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 选择 HDMI 输出

**选择 HDMI 输出**（Select HDMI output）动作会切换 Onkyo、Integra 或 Pioneer 功放上正在使用的 HDMI 输出（或输出组合）。您可以用它将画面发送到主电视、副输出上的投影仪，或同时发送到两者。

可用的输出代码取决于您的具体型号，因此您可能需要尝试几个才能找到正确的代码。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中使用此动作：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**（When）部分添加触发器。脚本不需要触发器。
4. 在**然后执行**（Then do）部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Onkyo: 选择 HDMI 输出**。
6. 设置功放实体以及您想要的 HDMI 输出代码。
7. 选择**保存**。

此动作不支持目标（target）。在用户界面中，您可以在**实体**字段中选择功放。

### 用户界面中的选项

- **`Entity`**：您要控制的功放的媒体播放器实体。您可以提供多个。
- **`HDMI output`**：要切换到的输出代码。可选值：no、analog、yes、out、out-sub、sub、hdbaset 或 both。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `media_player.onkyo_select_hdmi_output`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: media_player.onkyo_select_hdmi_output
  data:
    entity_id: media_player.onkyo
    hdmi_output: out-sub
```

</details>

这会将画面发送到副 HDMI 输出。

### YAML 中的选项

- **`entity_id`**（`string`，必需）：您要控制的功放的媒体播放器实体（一个或多个）。
- **`hdmi_output`**（`string`，必需）：要切换到的输出代码。可选值：no、analog、yes、out、out-sub、sub、hdbaset 或 both。

## 了解更多

- 可用的输出代码因型号而异。例如，在 TX-NR676E 上，`out` 选择主输出，`out-sub` 选择副输出，`sub` 选择两者。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
