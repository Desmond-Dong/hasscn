---
title: 移除
action: zha.remove
domain: zha
description: 从 ZHA Zigbee 网络中移除一个节点。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zha.permit
search: false
---

# 移除

使用此操作可以通过设备的 IEEE 地址将其从您的 Zigbee 网络中移除。您可以在 Home Assistant 中该设备的页面上找到 IEEE 地址。当您想从自动化（automation）或脚本（script）中移除设备，而不是通过用户界面操作时，此功能非常有用。

只有拥有管理员权限的用户才能运行此操作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中移除设备：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Zigbee Home Automation: Remove**。
6. 将 **IEEE** 设置为您要移除的设备的 IEEE 地址。
7. 选择 **保存**。

### 用户界面中的选项

- **`IEEE`**：要移除的设备的 IEEE 地址。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此操作引用为 `zha.remove`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zha.remove
  data:
    ieee: "00:0d:6f:00:05:7d:2d:34"
```

</details>

### YAML 中的选项

- **`ieee`**（`string`，必需）：要移除的设备的 IEEE 地址。

## 了解更多

- 移除设备是不可逆的。要再次使用该设备，您需要将其重新配对到网络。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [允许入网](/home-assistant/actions/zha.permit/)：打开 ZHA Zigbee 网络，以便新设备加入。
