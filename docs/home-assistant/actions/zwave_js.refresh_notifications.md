---
title: 刷新节点上的通知
action: zwave_js.refresh_notifications
domain: zwave_js
description: 刷新支持 Notification Command Class 的 Z-Wave 节点上的通知。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# 刷新节点上的通知

使用此动作刷新支持 Notification Command Class 的 Z-Wave 设备上指定类型的通知。当您想确保 Home Assistant 拥有该设备的最新通知状态时，此功能非常实用。

正确使用此动作需要具备 Z-Wave 的专业知识，例如 Z-Wave 规范中的通知类型和事件编号。

您可以将此动作指向一个或多个实体、设备或区域。必须至少提供其中一项。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中刷新通知：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从动作列表中搜索并选择 **Z-Wave: Refresh notifications on a node**。
6. 选择要指向的 Z-Wave 实体、设备或区域，然后设置 **Notification Type**。
7. 选择 **Save**。

### UI 中的选项

- **`Area ID(s)`**（可选）：要指向的区域。该区域内的所有 Z-Wave 设备和实体都会被指向。
- **`Device ID(s)`**（可选）：要指向的设备。
- **`Entity ID(s)`**（可选）：要指向的实体。
- **`Notification Type`**（必需）：Z-Wave 规范中定义的通知类型编号。
- **`Notification Event`**（可选）：Z-Wave 规范中定义的通知事件编号。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `zwave_js.refresh_notifications`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.refresh_notifications
  target:
    entity_id: binary_sensor.front_door
  data:
    notification_type: 6
```

</details>

### YAML 中的选项

- **`area_id`**（`[string, list]`，可选）：要指向的区域 ID 或区域 ID 列表。该区域内的所有 Z-Wave 设备和实体都会被指向。entity_id、device_id 或 area_id 中至少需要提供一个。
- **`device_id`**（`[string, list]`，可选）：要指向的设备 ID 或设备 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
- **`entity_id`**（`[string, list]`，可选）：要指向的实体 ID 或实体 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
- **`notification_type`**（`integer`，必需）：Z-Wave 规范中定义的通知类型编号。
- **`notification_event`**（`integer`，可选）：Z-Wave 规范中定义的通知事件编号。

## 相关知识

- 您必须至少指向一个实体、设备或区域。
- 设备必须支持 Notification Command Class。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
