---
title: 设置 HVAC 运行模式
action: nexia.set_hvac_run_mode
domain: nexia
description: 设置 Nexia 温控器的运行模式和 HVAC 模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - nexia.set_aircleaner_mode
  - nexia.set_humidify_setpoint
  - nexia.set_dehumidify_setpoint
search: false
---

# 设置 HVAC 运行模式

使用此动作在 Nexia、American Standard 或 Trane 温控器上设置运行模式、HVAC 模式，或两者同时设置。运行模式控制温控器是遵循其日程计划还是保持当前设置。HVAC 模式控制其制热、制冷，或两者兼有。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置运行模式、HVAC 模式，或两者同时设置：
1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您要控制的温控器。
6. 在该目标显示的动作中，在 **Nexia/American Standard/Trane** 下，选择 **Set HVAC run mode**。
7. 设置 **Run mode**、**HVAC mode**，或两者同时设置。
8. 选择 **Save**。

### 用户界面中的选项

- **`Run mode`**（可选）：温控器如何遵循其日程计划：`permanent_hold` 表示保持当前设置，`run_schedule` 表示遵循日程计划。
- **`HVAC mode`**（可选）：要设置的 HVAC 模式：`auto`、`cool` 或 `heat`。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作写作 `nexia.set_hvac_run_mode`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: nexia.set_hvac_run_mode
  target:
    entity_id: climate.downstairs
  data:
    run_mode: permanent_hold
    hvac_mode: cool
```

</details>

这会将 `climate.downstairs` 保持为制冷模式。

### YAML 中的选项

- **`run_mode`**（`string`，可选）：温控器如何遵循其日程计划：`permanent_hold` 表示保持当前设置，`run_schedule` 表示遵循日程计划。
- **`hvac_mode`**（`string`，可选）：要设置的 HVAC 模式：`auto`、`cool` 或 `heat`。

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

## 了解更多

- 两个选项都是可选的，但您必须至少提供 **Run mode** 或 **HVAC mode** 中的一个。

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



- [设置空气净化器模式](/home-assistant/actions/nexia.set_aircleaner_mode/)：设置 Nexia 温控器上的空气净化器模式。




- [设置加湿设定点](/home-assistant/actions/nexia.set_humidify_setpoint/)：设置 Nexia 温控器上的加湿设定点。




- [设置除湿设定点](/home-assistant/actions/nexia.set_dehumidify_setpoint/)：设置 Nexia 温控器上的除湿设定点。
