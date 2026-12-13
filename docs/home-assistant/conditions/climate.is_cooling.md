---
title: 恒温器正在制冷
condition: climate.is_cooling
domain: climate
description: 测试一个或多个恒温器是否正在制冷。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - climate.is_on
  - climate.is_heating
  - climate.is_drying
  - climate.is_hvac_mode
search: false
---

# 恒温器正在制冷

当恒温器 实体 正在主动制冷时，**恒温器正在制冷** 条件通过。设置为制冷模式的恒温器不一定持续运行。它会循环开启和关闭，以维持目标温度。使用 **恒温器正在制冷** 可以确认系统正处于主动制冷循环，而不仅仅是设置为制冷模式并处于空闲状态。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用 **恒温器正在制冷**：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分中，选择 **添加条件**。
4. 选择你要检查的内容。在 **按目标**（参见[目标](#targets)）下，选择你的恒温器所在的区域（例如客厅或卧室）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **恒温器正在制冷**。
6. 在 **条件满足时**（参见[行为](#behavior-with-multiple-targets)）下，选择 **任意** 或 **全部**，以控制当以多个恒温器为目标时该检查的行为方式。
7. 在 **至少持续** 下，设置恒温器必须持续制冷多长时间后条件才通过。将其保留为零即可立即通过。
8. 选择 **保存**。

### 界面中的选项

- **`Condition passes if`**：当以多个恒温器为目标时，控制结果如何组合。选择 **任意** 可在至少一个目标恒温器正在主动制冷时通过，或选择 **全部** 仅在每个目标恒温器都正在主动制冷时通过。默认值为 **任意**。
- **`For at least`**：恒温器必须持续制冷多长时间后条件才通过。默认值为零（立即通过）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，**恒温器正在制冷** 被称为 `climate.is_cooling`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: climate.is_cooling
  target:
    entity_id: climate.living_room
```

</details>

当客厅恒温器正在主动运行空调为该空间制冷时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当以多个恒温器为目标时，控制结果如何组合。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：恒温器必须持续制冷多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 climate 实体。

- **实体**：一个特定的 climate 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 climate 实体。
- **区域**：某个房间或区域中的每个 climate 实体。
- **楼层**：某个楼层上的每个 climate 实体。
- **标签**：共享某个标签的每个 climate 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 climate 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 注意事项

- 如果恒温器已达到目标温度并处于空闲状态，则它可能已设置为制冷模式，但并未主动制冷。如果你只关心模式设置，请使用[恒温器 HVAC 模式](/home-assistant/conditions/climate.is_hvac_mode/)。

- 处于 `unavailable` 或 `unknown` 状态的 Thermostats 会被跳过。使用 **Any** 时，只要其他目标 thermostats 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 thermostats 都匹配，条件才通过。如果所有目标 thermostats 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 此条件检查恒温器的当前动作，而不是其模式。要检查恒温器是否只是开启（任何活动模式）或关闭，请使用[恒温器已开启](/home-assistant/conditions/climate.is_on/)或[恒温器已关闭](/home-assistant/conditions/climate.is_off/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：空调运行时关闭百叶窗

当客厅恒温器正在主动制冷且太阳高悬于天空时，关闭百叶窗以减少热量进入。这有助于空调更高效地工作，而无需猜测它是否真的在运行。

- **触发器**：状态变化：客厅恒温器开始制冷
- **条件**：太阳高度角
  - **阈值类型**：高于 `30`°
- **条件**：恒温器正在制冷
  - **目标**：客厅恒温器
- **动作**：关闭窗帘

<details>
<summary>制冷期间关闭百叶窗的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Close blinds when cooling"
  triggers:
    - trigger: state
      entity_id: climate.living_room
      attribute: hvac_action
      to: "cooling"
  conditions:
    - condition: sun.elevation
      options:
        threshold:
          type: above
          value:
            number: 30
    - condition: climate.is_cooling
      target:
        entity_id: climate.living_room
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::













## 相关条件

探索相关条件：



- [恒温器已开启](/home-assistant/conditions/climate.is_on/)：测试一个或多个恒温器是否已开启。




- [温控器正在加热](/home-assistant/conditions/climate.is_heating/)：测试一个或多个温控器是否正在加热。




- [温控器正在除湿](/home-assistant/conditions/climate.is_drying/)：测试一个或多个温控器是否正在除湿。




- [恒温器 HVAC 模式](/home-assistant/conditions/climate.is_hvac_mode/)：测试一个或多个恒温器是否设置为特定的 HVAC 模式。
