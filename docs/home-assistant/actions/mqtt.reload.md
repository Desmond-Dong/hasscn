---
title: 重新加载
action: mqtt.reload
domain: mqtt
description: 从您的 YAML 配置中重新加载 MQTT 实体。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mqtt.publish
  - mqtt.dump
search: false
---

# 重新加载

使用此操作可重新加载您在 YAML 中手动配置的 MQTT 实体，而无需重启 Home Assistant。一个常见用法是：在 `configuration.yaml` 文件中编辑完 MQTT 实体后，立即应用您的更改。

此操作仅重新加载您通过 YAML 设置的实体。通过 MQTT 发现自动添加的实体不受影响。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中重新加载 MQTT 实体：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您要设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **MQTT: 重新加载**。
6. 选择 **保存**。

### 界面中的选项

此操作没有选项。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，将此操作称为 `mqtt.reload`。它不接受任何选项：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mqtt.reload
```

</details>

### YAML 中的选项

此操作没有选项。

## 须知

- 您通常会在编辑完 MQTT 实体后直接从 [![Open **设置** > **工具** > **操作** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/) 运行此操作，这样无需重启即可看到结果。
- 重新加载完成后，Home Assistant 会触发 `event_mqtt_reloaded` 事件。您可以将此事件用作自动化触发器。
- 只有管理员可以运行此操作。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [发布](/home-assistant/actions/mqtt.publish/)：向 MQTT 主题发布一条消息。




- [导出](/home-assistant/actions/mqtt.dump/)：将某个主题上的所有消息写入文件以进行调试。
