---
title: 警报已设为离家布防
condition: alarm_control_panel.is_armed_away
domain: alarm_control_panel
description: 检查一个或多个警报是否处于离家模式布防状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - alarm_control_panel.is_armed
  - alarm_control_panel.is_disarmed
search: false
---

# 警报已设为离家布防

当有一个或多个警报控制面板实体处于离家模式布防状态时，**警报已设为离家布防**条件通过。可以用它来阻止在空无一人的房屋中毫无意义的自动化，例如跳过温控器日程、暂缓回家照明，或暂停扫地机器人。反过来，也可以用它来_启用_仅在离家时运行的自动化，例如在无人在家时将暖气调低到节能温度以节省能源。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分中，选择 **添加条件**。
4. 选择你想要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择你的警报面板所在的区域（例如你的走廊或玄关）。你也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **警报已设为离家布防**。
6. 在 **条件通过如果** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**，以控制当以多个警报面板为目标时检查的行为方式。
7. 在 **持续至少** 下，设置警报必须处于此状态多长时间后条件才通过。将其保留为零即可立即通过。
8. 选择 **保存**。

### UI 中的选项

- **`Condition passes if`**：当以多个警报面板为目标时，控制结果如何组合。选择 **任意** 表示只要至少有一个目标警报处于离家布防状态即通过，选择 **全部** 表示仅当所有目标警报都处于离家布防状态时才通过。
- **`For at least`**：警报必须处于离家模式布防状态多长时间后条件才通过。设置为零即可立即通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件称为 `alarm_control_panel.is_armed_away`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: alarm_control_panel.is_armed_away
  target:
    entity_id: alarm_control_panel.hallway
```

</details>

当走廊警报面板当前处于离家模式布防状态时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当以多个警报面板为目标时，控制结果如何组合。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：警报必须处于离家模式布防状态多长时间后条件才通过。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 alarm_control_panel 实体。

- **实体**：一个特定的 alarm_control_panel 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 alarm_control_panel 实体。
- **区域**：某个房间或区域中的每个 alarm_control_panel 实体。
- **楼层**：某个楼层上的每个 alarm_control_panel 实体。
- **标签**：共享某个标签的每个 alarm_control_panel 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 alarm_control_panel 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 处于 `unavailable` 或 `unknown` 状态的 Alarm panels 会被跳过。使用 **Any** 时，只要其他目标 alarm panels 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 alarm panels 都匹配，条件才通过。如果所有目标 alarm panels 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 如果你想检查警报是否处于任意模式的布防状态（而不仅是离家模式），请使用[警报已布防](/home-assistant/conditions/alarm_control_panel.is_armed/)。
- 要检查相反的状态，请使用[警报已撤防](/home-assistant/conditions/alarm_control_panel.is_disarmed/)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：检测到漏水且无人在家时调低温控器

当漏水传感器检测到漏水时，将温控器调低以防止进一步损坏，但仅在警报处于离家模式布防状态时执行。如果有人在家，应由他们自行处理。

- **触发器**：状态变化
  - **实体**：漏水传感器
  - **变为**：开启
- **条件**：警报已设为离家布防
- **目标**：走廊警报面板
- **条件通过如果**：任意
- **动作**：设置温控器目标温度
  - **目标**：温控器
  - **温度**：`15`

<details>
<summary>离家时因漏水调低温控器的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lower thermostat on leak when away"
  triggers:
    - trigger: state
      entity_id: binary_sensor.basement_water_leak
      to: "on"
  conditions:
    - condition: alarm_control_panel.is_armed_away
      target:
        entity_id: alarm_control_panel.hallway
      options:
        behavior: any
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.thermostat
      data:
        temperature: 15
```

</details>

</details>

### 自动化：无人在家时跳过温控器日程

你的温控器通常全天遵循舒适日程。当警报处于离家布防状态时，没有必要对空无一人的房屋进行加热或制冷。此自动化在应用日程温度之前检查离家状态，在有人回家之前节省能源。

- **触发器**：时间：07:00（早晨日程）
- **条件**：非
  - **条件**：警报已设为离家布防
    - **目标**：家庭警报
- **动作**：设置温控器目标温度
  - **目标温度**：`21`°C

<details>
<summary>离家时跳过温控器日程的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Skip heating schedule when away"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: not
      conditions:
        - condition: alarm_control_panel.is_armed_away
          target:
            entity_id: alarm_control_panel.home_alarm
          options:
            behavior: any
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.living_room
      data:
        temperature: 21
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



- [警报已布防](/home-assistant/conditions/alarm_control_panel.is_armed/)：测试一个或多个警报是否已布防。




- [Alarm is disarmed](/home-assistant/conditions/alarm_control_panel.is_disarmed/)：测试一个或多个警报是否已撤防。
