---
title: 开始超级氯化
action: screenlogic.start_super_chlorination
domain: screenlogic
description: 在 ScreenLogic 网关上启动超级氯化。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - screenlogic.stop_super_chlorination
  - screenlogic.set_color_mode
search: false
---

# 开始超级氯化

**Pentair ScreenLogic: Start super chlorination**（开始超级氯化）动作会在您的 ScreenLogic 网关上启动一个超级氯化周期，提高氯含量以对泳池进行冲击处理。您可以设置运行时长，也可以保持默认的 24 小时。

这非常适合自动安排冲击处理，例如在繁忙的周末或一段炎热天气之后。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中启动超级氯化：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Pentair ScreenLogic: Start super chlorination**。
6. 为您的网关选择 **配置条目**，并可选择设置 **运行时间**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

- **`Config entry`**（必需）：要在其上启动超级氯化的 ScreenLogic 网关。
- **`Run time`**（可选）：超级氯化运行的小时数，范围为 0 到 72。默认为 24 小时。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `screenlogic.start_super_chlorination`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: screenlogic.start_super_chlorination
  data:
    config_entry: YOUR_CONFIG_ENTRY_ID
    runtime: 12
```

</details>

这会启动 12 小时的超级氯化。

### YAML 中的选项

- **`config_entry`**（`string`，必需）：要在其上启动超级氯化的 ScreenLogic 网关。
- **`runtime`**（`integer`，可选，默认 `24`）：超级氯化运行的小时数，范围为 0 到 72。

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



- [停止超级氯化](/home-assistant/actions/screenlogic.stop_super_chlorination/)：停止 ScreenLogic 网关上的超级氯化。




- [设置颜色模式](/home-assistant/actions/screenlogic.set_color_mode/)：为 ScreenLogic 网关上所有支持颜色的灯光设置颜色模式。
