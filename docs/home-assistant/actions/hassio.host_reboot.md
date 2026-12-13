---
title: 重启主机系统
action: hassio.host_reboot
domain: hassio
description: 重启主机系统。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - hassio.host_shutdown
related:
  - docs: /common-tasks/general/restarting/#rebooting-the-system
  - title: 重启系统
search: false
---

# 重启主机系统

使用此动作重启 Home Assistant 所运行的主机系统。这会重启整台机器，而不仅仅是 Home Assistant，因此所有应用和操作系统都会随之重启。

:::caution
重启主机期间，Home Assistant 和您的所有应用将暂时不可用。家中任何在此期间依赖 Home Assistant 的人都将无法访问，直到系统恢复运行。
:::

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中重启主机：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Supervisor: Reboot the host system**。
6. 选择 **保存**。

### 界面中的选项

此动作没有选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `hassio.host_reboot`。它不接受任何选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: hassio.host_reboot
```

</details>

### YAML 中的选项

此动作没有选项。

## 了解更多

- 只有管理员才能运行此动作。
- 此动作仅在您运行 Home Assistant Operating System 或 Supervised 安装方式时可用。在 Home Assistant Container 或 Home Assistant Core 上不可用。
- 当您需要干净地重启整台机器时，通常可以从 [![Open **设置** > **工具** > **动作** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/) 手动运行此动作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [关闭主机系统电源](/home-assistant/actions/hassio.host_shutdown/)：关闭主机系统电源。
