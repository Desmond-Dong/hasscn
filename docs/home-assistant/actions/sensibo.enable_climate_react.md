---
title: 启用 Climate React
action: sensibo.enable_climate_react
domain: sensibo
description: 在 Sensibo 空调设备上启用并配置 Climate React。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - sensibo.get_device_capabilities
  - sensibo.full_state
search: false
---

# 启用 Climate React

使用此动作在 Sensibo 空调设备上启用并配置 Climate React。当温度、体感温度或湿度超过您设定的阈值时，Climate React 会自动将设备切换到您定义的状态。

启用此动作的同时也会开启 Climate React。高状态和低状态必须与 Sensibo API 期望的格式完全一致，因此第一次配置时，最简单的方法是在 Sensibo 应用中配置 Climate React。使用[获取设备模式能力](/home-assistant/actions/sensibo.get_device_capabilities/)动作来查找您的设备的有效值。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中启用 Climate React：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择您要控制的内容。在 **按目标** 下（参见[目标](#targets)），选择 Sensibo 空调设备。
6. 在该目标显示的动作中，在 **Sensibo** 下，选择 **启用 Climate React**。
7. 设置阈值、状态和触发类型。
8. 选择 **保存**。

### UI 中的选项

- **`Threshold high`**：超过该值时应用高状态。
- **`State high threshold`**：当值超过高阈值时应用的完整状态。
- **`Threshold low`**：低于该值时应用低状态。
- **`State low threshold`**：当值低于低阈值时应用的完整状态。
- **`Trigger type`**：要响应的内容，可以是温度、体感温度或湿度。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作引用为 `sensibo.enable_climate_react`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sensibo.enable_climate_react
  target:
    entity_id: climate.living_room
  data:
    high_temperature_threshold: 24
    high_temperature_state:
      on: true
      targetTemperature: 21
      mode: cool
      fanLevel: high
      temperatureUnit: C
      swing: stopped
      horizontalSwing: stopped
      light: "on"
    low_temperature_threshold: 19
    low_temperature_state:
      on: true
      targetTemperature: 23
      mode: heat
      fanLevel: high
      temperatureUnit: C
      swing: stopped
      horizontalSwing: stopped
      light: "on"
    smart_type: temperature
```

</details>

### YAML 中的选项

- **`high_temperature_threshold`**（`float`，必需）：超过该值时应用高状态。
- **`high_temperature_state`**（`map`，必需）：当值超过高阈值时应用的完整状态。
- **`low_temperature_threshold`**（`float`，必需）：低于该值时应用低状态。
- **`low_temperature_state`**（`map`，必需）：当值低于低阈值时应用的完整状态。
- **`smart_type`**（`string`，必需）：要响应的内容。可选择 temperature、feelslike 或 humidity。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 climate 实体 运行动作。

- **实体**：一个特定的 climate 实体，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 climate 实体。
- **区域**：某个房间或区域中的所有 climate 实体。
- **楼层**：某个楼层上的所有 climate 实体。
- **标签**：共享某个标签的所有 climate 实体。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，你可以排除某个区域中的一个 climate 实体。

## 须知

- 高状态和低状态是完整状态。完整状态如下所示：

  ```yaml
  on: true
  fanLevel: high
  temperatureUnit: C
  targetTemperature: 23
  mode: cool
  swing: fixedBottom
  horizontalSwing: fixedLeft
  light: "on"
  ```

- 所有值均区分大小写，必须与 Sensibo API 期望的值一致。使用[获取设备模式能力](/home-assistant/actions/sensibo.get_device_capabilities/)动作来查找您的设备的有效值。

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



- [获取设备模式能力](/home-assistant/actions/sensibo.get_device_capabilities/)：返回 Sensibo 气候设备在所选 HVAC 模式下支持的设置。




- [设置完整状态](/home-assistant/actions/sensibo.full_state/)：通过单条命令向 Sensibo 空调设备发送完整状态。
