---
title: 设置气候定时器
action: tado.set_climate_timer
domain: tado
description: 在设定的时间内开启 Tado 气候实体。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_actions:
  - tado.set_water_heater_timer
  - tado.set_climate_temperature_offset
  - tado.add_meter_reading
search: false
---

# 设置气候定时器

**Tado: 设置气候定时器** 动作会将 Tado 气候设备（例如散热器阀门）切换到目标温度并保持设定的时间。这相当于手动增强：设备会加热到你选择的温度，然后恢复到原有日程。

你可以设置固定的时间段，也可以选择一个覆盖（overlay）来决定更改何时结束，例如保持到下一个日程时间段。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

要从自动化或脚本中设置气候定时器：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Tado: 设置气候定时器**。
6. 在 **目标** 下，选择要控制的气候实体。
7. 输入 **温度**，并可选地输入 **时间段** 或 **覆盖**。
8. 选择 **保存**。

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

### 界面中的选项

- **`Temperature`**（必需）：要将气候实体设置到的目标温度。
- **`Time period`**（可选）：该更改应持续的时间长度，例如 01:30:00。请选择此项或一个覆盖。
- **`Overlay`**（可选）：请选择此项或一个时间段。它决定更改何时结束：NEXT_TIME_BLOCK 会保持到下一个日程时间段，MANUAL 会保持到你将其移除，TADO_DEFAULT 则使用 Tado 应用中的设置。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/) 和 [脚本](/home-assistant/docs/script/)。

在 YAML 中，此动作称为 `tado.set_climate_timer`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: tado.set_climate_timer
  target:
    entity_id: climate.heating
  data:
    temperature: 20.5
    time_period: "01:30:00"
```

</details>

### YAML 中的选项

- **`temperature`**（`float`，必需）：要将气候实体设置到的目标温度。
- **`time_period`**（`string`，可选）：该更改应持续的时间长度，例如 01:30:00。 请选择此项或一个覆盖。
- **`requested_overlay`**（`string`，可选）：请选择此项或一个时间段。它决定更改何时结束： NEXT_TIME_BLOCK 会保持到下一个日程时间段，MANUAL 会保持到 你将其移除，TADO_DEFAULT 则使用 Tado 应用中的设置。

## 注意事项

- 请设置时间段或覆盖中的一项，不要同时设置两者。

## 亲自试一试

准备好测试了吗？打开 [![Open **Settings** > **Tools** > **Actions** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 脚本：同时提升供暖和热水

使用单个脚本同时提升散热器和热水的温度。在寒冷的早晨作为仪表盘按钮非常方便。

- **动作**：Tado: 设置气候定时器
  - **目标**：供暖
  - **温度**：`25`°
  - **时间段**：`01:30:00`
- **动作**：Tado: 设置热水器定时器
  - **目标**：热水
  - **时间段**：`01:30:00`

<details>
<summary>加强供暖和热水的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
script: |
  alias: "Boost heating and hot water"
  sequence:
    - action: tado.set_climate_timer
      target:
        entity_id: climate.heating
      data:
        temperature: 25
        time_period: "01:30:00"
    - action: tado.set_water_heater_timer
      target:
        entity_id: water_heater.hot_water
      data:
        time_period: "01:30:00"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::










## 相关动作

探索相关动作：



- [设置热水器定时器](/home-assistant/actions/tado.set_water_heater_timer/)：将 Tado 热水器开启一段设定的时间。




- [设置气候温度偏移](/home-assistant/actions/tado.set_climate_temperature_offset/)：设置 Tado 气候实体的温度偏移。




- [添加抄表读数](/home-assistant/actions/tado.add_meter_reading/)：向 Tado Energy IQ 添加抄表读数。
