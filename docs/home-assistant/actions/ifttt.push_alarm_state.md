---
title: 推送警报状态
action: ifttt.push_alarm_state
domain: ifttt
description: 更新 IFTTT 警报控制面板的状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - ifttt.trigger
search: false
---

# 推送警报状态

使用此动作告诉 Home Assistant 您通过 [IFTTT](/home-assistant/integrations/ifttt/) 控制的警报系统的当前状态。它会更新 [IFTTT 警报控制面板](/home-assistant/integrations/alarm_control_panel.ifttt/) 的状态，而不会向警报系统本身发送任何内容。

仅当您在 `configuration.yaml` 文件中设置了 IFTTT 警报控制面板时，此动作才可用。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中推送警报状态：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **IFTTT: Push alarm state**。
6. 在 **Entity ID** 中，选择 IFTTT 警报控制面板。
7. 在 **State** 中，输入新状态，例如 `armed_away`。
8. 选择 **Save**。

此动作不支持目标。您需要改用 **Entity ID** 选项来选择警报控制面板。

### UI 中的选项

- **`Entity ID`**（必需）：要更新的 IFTTT 警报控制面板。
- **`State`**（必需）：警报的新状态：`disarmed`、`armed_home`、`armed_away` 或 `armed_night`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `ifttt.push_alarm_state`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: ifttt.push_alarm_state
  data:
    entity_id: alarm_control_panel.home
    state: armed_away
```

</details>

这会将 `alarm_control_panel.home` 的状态设置为 armed away（离家布防）。

### YAML 中的选项

- **`entity_id`**（`[string, list]`，必需）：要更新的 IFTTT 警报控制面板（一个或多个）。
- **`state`**（`string`，必需）：警报的新状态：`disarmed`、`armed_home`、`armed_away` 或 `armed_night`。

## 温馨提示

- 大多数情况下，IFTTT 会替您调用此动作。当您的警报系统状态发生变化时，IFTTT 小程序（applet）会向 Home Assistant 发送一个 Web 请求。请参阅[所需的 IFTTT 小程序](/home-assistant/integrations/alarm_control_panel.ifttt/#required-ifttt-applets)。
- 其他警报状态（如 `triggered` 或 `pending`）会被忽略。
- 此动作仅更改 Home Assistant 显示的内容。要对警报系统进行布防或撤防，请使用常规的警报控制面板动作，它们会向 IFTTT 发送一个事件。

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



- [触发器](/home-assistant/actions/ifttt.trigger/)：向 IFTTT 发送一个事件，以启动你的 IFTTT applet。
