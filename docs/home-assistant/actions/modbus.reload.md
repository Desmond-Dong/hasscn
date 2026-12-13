---
title: 重新加载
action: modbus.reload
domain: modbus
description: 从您的 YAML 配置中重新加载 Modbus 配置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - modbus.stop
  - modbus.write_register
  - modbus.write_coil
search: false
---

# 重新加载

使用此操作可以在不重启 Home Assistant 的情况下从 YAML 重新加载您的 Modbus 配置。这会将更改应用到您的集线器和实体（entity），并重新启动连接。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中重新加载 Modbus 配置：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create** 来创建一个新的。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Modbus: Reload**。
6. 选择 **Save**。

此操作不支持目标（target）。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体或标签（label）。只有拥有管理员权限的用户才能运行此操作。

### 用户界面中的选项

此操作在用户界面中没有其他选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作引用为 `modbus.reload`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: modbus.reload
```

</details>

这将从您的 YAML 配置中重新加载 Modbus 配置。

### YAML 中的选项

此操作在 YAML 中没有其他选项。

## 了解更多

- 在 YAML 中修改 Modbus 配置后运行此操作，这样无需重启即可使更改生效。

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



- [停止](/home-assistant/actions/modbus.stop/)：停止 Modbus hub 并关闭其连接。




- [写入寄存器](/home-assistant/actions/modbus.write_register/)：将一个值写入一个或多个 Modbus 保持寄存器。




- [写入线圈](/home-assistant/actions/modbus.write_coil/)：将一个状态写入一个或多个 Modbus 线圈。
