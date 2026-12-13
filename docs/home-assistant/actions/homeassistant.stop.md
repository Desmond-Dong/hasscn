---
title: 停止 Home Assistant
action: homeassistant.stop
domain: homeassistant
description: 停止 Home Assistant 实例。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - homeassistant.restart
related:
  - docs: /common-tasks/general/restarting/#shutting-down-the-system
  - title: 关闭系统
search: false
---

# 停止 Home Assistant

使用此动作可停止 Home Assistant。停止后，必须从主机设备重新启动 Home Assistant。常见用途是在关闭主机时作为其中一步干净地关闭 Home Assistant。

只有具有管理员权限的用户才能运行此动作。

:::caution
此动作运行后，Home Assistant 将不再运行，且无法自行重新启动。你需要访问主机设备才能将其重新启动。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中停止 Home Assistant：

1. 转到 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Core 集成：停止 Home Assistant**。
6. 选择 **保存**。

### UI 中的选项

此动作没有选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作称为 `homeassistant.stop`。一个基本示例如下所示：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: homeassistant.stop
```

</details>

### YAML 中的选项

此动作没有选项。

## 须知

- 如果要重启而不是停止，请使用 [重启 Home Assistant](/home-assistant/actions/homeassistant.restart/) 动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [重启 Home Assistant](/home-assistant/actions/homeassistant.restart/)：在检查配置后重启 Home Assistant。
