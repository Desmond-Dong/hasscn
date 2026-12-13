---
title: 通过多播在多个设备上设置值
action: zwave_js.multicast_set_value
domain: zwave_js
description: 使用多播同时更改多个 Z-Wave 设备上的值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - zwave_js.set_value
search: false
---

# 通过多播在多个设备上设置值

使用此动作通过多播同时更改多个 Z-Wave 设备上的相同值，所有目标设备会同时收到消息。这对于让一组设备保持同步非常方便，例如在完全相同的时刻为多个调光器设置相同的亮度级别。

正确使用此动作需要具备特定的 Z-Wave 知识，例如 Z-Wave 设备的值寻址模型以及 Z-Wave 多播机制。此动作仅执行最少的验证，并将您的输入直接传递给 Z-Wave JS API。对于单个设备，请改用[设置值](/home-assistant/actions/zwave_js.set_value/)动作。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要在自动化或脚本中通过多播设置值：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从动作列表中搜索并选择 **Z-Wave: Set a value on multiple devices via multicast**。
6. 选择要作为目标的 Z-Wave 实体、设备或区域，然后设置 **Command class**、**Property** 和 **Value**。
7. 选择 **Save**。

### 界面中的选项

- **`Area ID(s)`**（可选）：要作为目标的区域。该区域内的所有 Z-Wave 设备和实体都会成为目标。
- **`Device ID(s)`**（可选）：要作为目标的设备。
- **`Entity ID(s)`**（可选）：要作为目标的实体。
- **`Broadcast`**（可选）：开启时，命令将广播到网络上的所有节点。默认为关闭。
- **`Command class`**（必需）：该值的命令类（command class）ID。
- **`Endpoint`**（可选）：该值的端点。
- **`Property`**（必需）：该值的属性（property）ID。
- **`Property key`**（可选）：该值的属性键（property key）ID。
- **`Value`**（必需）：要设置的新值。
- **`Options`**（可选）：设置值选项的映射。可用选项请参阅 Z-Wave JS 文档。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `zwave_js.multicast_set_value`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: zwave_js.multicast_set_value
  target:
    entity_id:
      - light.living_room
      - light.kitchen
  data:
    command_class: 38
    property: targetValue
    value: 50
```

</details>

### YAML 中的选项

- **`area_id`**（`[string, list]`，可选）：要作为目标的区域 ID 或区域 ID 列表。该区域内的所有 Z-Wave 设备和实体都会成为目标。
- **`device_id`**（`[string, list]`，可选）：要作为目标的设备 ID 或设备 ID 列表。非广播时必须至少解析出两个实体或设备。
- **`entity_id`**（`[string, list]`，可选）：要作为目标的实体 ID 或实体 ID 列表。非广播时必须至少解析出两个实体或设备。
- **`broadcast`**（`boolean`，可选，默认 `false`）：是否将命令广播到网络上的所有节点。当您只有一个 Z-Wave 网络时，此项为 true 时无需提供设备或实体。有多个网络时，请至少提供一个设备或实体，以便动作知道要针对哪个网络。
- **`command_class`**（`integer`，必需）：该值的命令类（command class）ID。
- **`property`**（`[string, integer]`，必需）：该值的属性（property）ID。
- **`property_key`**（`[string, integer]`，可选）：该值的属性键（property key）ID。
- **`endpoint`**（`integer`，可选）：该值的端点。
- **`value`**（`any`，必需）：要设置的新值。
- **`options`**（`map`，可选）：设置值选项的映射。可用选项请参阅 Z-Wave JS 文档。

## 了解更多

- 非广播时，请至少以同一 Z-Wave 网络上的两个实体或设备为目标。
- 多播仅适用于同一 Z-Wave 网络上的设备。

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::




## 相关动作

探索相关动作：



- [设置值](/home-assistant/actions/zwave_js.set_value/)：更改 Z-Wave 设备上 Z-Wave 识别的任意值。
