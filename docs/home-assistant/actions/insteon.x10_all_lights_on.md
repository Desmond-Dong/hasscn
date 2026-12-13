---
title: X10 所有灯开启
action: insteon.x10_all_lights_on
domain: insteon
description: 为某个房屋代码发送 X10 所有灯开启命令。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - insteon.x10_all_lights_off
  - insteon.x10_all_units_off
search: false
---

# X10 所有灯开启

**Insteon: X10 所有灯开启**动作会向使用指定房屋代码的每个 X10 灯发送 X10 *所有灯开启*命令。

当您的 Insteon 网络中有 X10 灯，并且希望一次性将它们全部打开时，这很有用，例如作为回家自动化的一部分。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本发送 X10 所有灯开启命令：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新自动化，请在**当**部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在**则执行**部分，选择**添加动作**。
5. 在搜索框中，搜索并选择 **Insteon: X10 所有灯开启**。
6. 选择 **Housecode**。
7. 选择**保存**。

此动作不支持目标（target）。在 UI 中，不会提示您选择区域、设备、实体或标签。

### UI 中的选项

- **`Housecode`**（必需）：X10 房屋代码，从 `a` 到 `p`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此动作引用为 `insteon.x10_all_lights_on`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: insteon.x10_all_lights_on
  data:
    housecode: a
```

</details>

这会向房屋代码 `a` 发送 X10 所有灯开启命令。

### YAML 中的选项

- **`housecode`**（`string`，必需）：X10 房屋代码，从 `a` 到 `p`。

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



- [X10 全部关灯](/home-assistant/actions/insteon.x10_all_lights_off/)：为指定的房屋代码发送 X10 全部关灯命令。




- [X10 全部设备关闭](/home-assistant/actions/insteon.x10_all_units_off/)：为指定的房屋代码发送 X10 全部设备关闭命令。
