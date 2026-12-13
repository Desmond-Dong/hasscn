---
title: 关闭主机系统电源
action: hassio.host_shutdown
domain: hassio
description: 关闭主机系统电源。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hassio.host_reboot
related:
  - docs: /common-tasks/general/restarting/#shutting-down-the-system
  - title: Shutting down the system
search: false
---

# 关闭主机系统电源

使用此动作可以关闭运行 Home Assistant 的主机系统。这将关闭整台机器，包括操作系统和所有应用程序。

:::warning
关机后，系统将保持关闭状态，直到您手动重新开机。Home Assistant 无法自行重新启动，因此只有在您有办法重新为机器通电时才使用此动作。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中关闭主机：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 搜索并选择 **Home Assistant Supervisor：关闭主机系统**。
6. 选择**保存**。

### UI 中的选项

此动作没有选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `hassio.host_shutdown`。它不接受任何选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hassio.host_shutdown
```

</details>

### YAML 中的选项

此动作没有选项。

## 温馨提示

- 只有管理员才能运行此动作。
- 此动作仅在您运行 Home Assistant Operating System 或 Supervised 安装方式时可用。在 Home Assistant Container 或 Home Assistant Core 上不可用。
- 一个常见的用途是在拔掉电源或移动机器之前安全关机，例如在停电期间由 <abbr title="uninterruptible power supply">UPS</abbr> 电量过低触发。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [重启主机系统](/home-assistant/actions/hassio.host_reboot/)：重启主机系统。
