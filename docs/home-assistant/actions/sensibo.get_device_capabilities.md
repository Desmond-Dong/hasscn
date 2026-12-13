---
title: 获取设备模式能力
action: sensibo.get_device_capabilities
domain: sensibo
response: required
description: 返回 Sensibo 气候设备在所选 HVAC 模式下支持的设置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - sensibo.full_state
  - sensibo.enable_climate_react
search: false
---

# 获取设备模式能力

使用此动作可以了解 Sensibo 气候设备在特定 HVAC 模式下支持哪些设置。[设置完整状态](/home-assistant/actions/sensibo.full_state/)和[启用 Climate React](/home-assistant/actions/sensibo.enable_climate_react/)动作都要求其取值与 Sensibo API 允许的值完全一致，并且这些值区分大小写。请先运行此动作以获取有效选项列表，然后将所需的选项复制到其他动作、自动化或脚本中。

此动作以[响应数据](/home-assistant/docs/automation/action/#action-response-data)的形式返回结果，并且不会对设备进行任何更改。

此动作会返回数据，您可以在同一自动化或脚本的后续步骤中使用这些数据。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中获取设备能力：

1. 进入 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择该 Sensibo 气候设备。
6. 在该目标显示的动作中，在 **Sensibo** 下，选择**获取设备模式能力**。
7. 选择您想要获取能力的 **HVAC 模式**。
8. 选择**保存**。

### UI 中的选项

- **`HVAC mode`**：要获取其能力的 HVAC 模式。可选择制冷、制热、除湿、送风或自动。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `sensibo.get_device_capabilities`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: sensibo.get_device_capabilities
  target:
    entity_id: climate.living_room
  data:
    hvac_mode: cool
  response_variable: capabilities
```

</details>

这会将制冷模式支持的设置存储在名为 `capabilities` 的变量中。

### YAML 中的选项

- **`hvac_mode`**（`string`，必需）：要获取其能力的 HVAC 模式。可选择制冷、制热、除湿、送风或自动。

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

## 响应数据

此动作始终返回数据，因此必须提供响应变量。如果省略它，动作在运行时会失败。请使用响应变量来存储数据，供同一自动化或脚本的后续步骤使用。详情请参阅[动作响应数据](/home-assistant/docs/automation/action/#action-response-data)。

此动作返回所选 HVAC 模式下设备支持的设置的映射，以及每个设置的允许取值。根据设备的不同，这可能包括风扇档位、摆动模式、水平摆动模式、目标温度和灯光选项等设置。这些值区分大小写，因此请完全按照返回的内容进行复制。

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



- [设置完整状态](/home-assistant/actions/sensibo.full_state/)：通过单条命令向 Sensibo 空调设备发送完整状态。




- [启用 Climate React](/home-assistant/actions/sensibo.enable_climate_react/)：在 Sensibo 空调设备上启用并配置 Climate React。
