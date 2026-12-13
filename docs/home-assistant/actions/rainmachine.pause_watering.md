---
title: 暂停所有浇水
action: rainmachine.pause_watering
domain: rainmachine
description: 暂停所有浇水活动若干秒。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - rainmachine.unpause_watering
  - rainmachine.stop_all
  - rainmachine.restrict_watering
search: false
---

# 暂停所有浇水

**RainMachine: Pause all watering** 动作会暂停 RainMachine 控制器上的所有浇水活动，持续设定的秒数。暂停结束后，之前的浇水活动会自动恢复。

这适用于短暂的中断，例如您在花园里时暂停洒水器，而无需更改底层的时间表。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中暂停浇水：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **RainMachine: Pause all watering**。
6. 选择 **Controller** 并输入暂停的 **Duration**（以秒为单位）。
7. 选择 **Save**。

### 用户界面中的选项

- **`Controller`**（必需）：要暂停其浇水活动的控制器。
- **`Duration`**（必需）：暂停浇水的时长，以秒为单位。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `rainmachine.pause_watering`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: rainmachine.pause_watering
  data:
    device_id: 4de41b1e3d8f0b6e3c0e2a3b1f5a7c9d
    seconds: 600
```

</details>

### YAML 中的选项

- **`device_id`**（`string`，必需）：要暂停其浇水活动的控制器。
- **`seconds`**（`integer`，必需）：暂停浇水的时长，以秒为单位。

## 了解更多

- 控制器最多可暂停 12 小时（43200 秒）。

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



- [恢复所有浇水](/home-assistant/actions/rainmachine.unpause_watering/)：恢复所有已暂停的浇水活动。




- [停止所有浇水](/home-assistant/actions/rainmachine.stop_all/)：停止所有浇水活动。




- [限制所有浇水](/home-assistant/actions/rainmachine.restrict_watering/)：在指定时间段内禁止启动所有浇水活动。
