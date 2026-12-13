---
title: 导出
action: mqtt.dump
domain: mqtt
description: 将某个主题上的所有消息写入文件以进行调试。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - mqtt.publish
  - mqtt.reload
search: false
---

# 导出

使用此动作（action）可以捕获在某个主题上发布的每条消息，并将它们写入文件。一个常见的用途是调试设备或集成（integration），这样你就能确切地看到它通过 MQTT 发送了什么。

消息会被写入配置文件夹中的 `mqtt_dump.txt` 文件。Home Assistant 会监听你设置的时长，然后将收集到的消息写入文件。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化（automation）或脚本（script）中导出消息：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **MQTT: 导出**。
6. 输入要监听的 **主题**。你可以使用通配符，例如 `zigbee2mqtt/#`。
7. 可选：设置监听的 **时长**（以秒为单位）。
8. 选择 **保存**。

### 用户界面中的选项

- **`Topic`**：要监听的主题。你可以使用通配符（例如 `#` 或 `+`）来捕获来自多个主题的消息。
- **`Duration`**（可选）：监听消息的时长（以秒为单位）。默认情况下，Home Assistant 监听 5 秒。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `mqtt.dump`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: mqtt.dump
  data:
    topic: zigbee2mqtt/#
```

</details>

### YAML 中的选项

- **`topic`**（`string`，必需）：要监听的主题。你可以使用通配符（例如 `#` 或 `+`）来捕获来自多个主题的消息。
- **`duration`**（`integer`，可选，默认 `5`）：监听消息的时长（以秒为单位）。默认情况下，Home Assistant 监听 5 秒。

## 了解更多

- 此动作主要是一个调试工具。当你想查看设备发送了什么时，通常可以从 [![Open **设置** > **工具** > **动作** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/) 运行它。
- 收集到的消息会被写入配置文件夹中的 `mqtt_dump.txt` 文件。每次运行都会覆盖之前的文件。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::







## 相关动作

探索相关动作：



- [发布](/home-assistant/actions/mqtt.publish/)：向 MQTT 主题发布一条消息。




- [重新加载](/home-assistant/actions/mqtt.reload/)：从您的 YAML 配置中重新加载 MQTT 实体。
