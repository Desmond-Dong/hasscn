---
title: 电池电量
condition: battery.is_level
domain: battery
description: 测试电池电量是否高于阈值、低于阈值或处于某个数值范围内。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - battery.is_charging
  - battery.is_not_charging
  - battery.is_low
  - battery.is_not_low
search: false
---

# 电池电量

当电池读数满足你定义的阈值时，**电池电量**条件会通过。你可以检查电池是否高于、低于或处于特定百分比范围内。用它来仅在设备仍有足够电量时运行自动化，或仅在电池电量低到需要关注时才运行自动化。

要直观查看所有电池状态，请打开 [![Open **Maintenance** dashboard in your Home Assistant instance.](https://my.home-assistant.io/badges/maintenance.svg)](https://my.home-assistant.io/redirect/maintenance/)。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**电池电量**：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择使用电池的设备所在区域（例如走廊或花园）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**电池电量**。
6. 在**阈值类型**下，设置条件要检查的电池电量：
   1. 选择读数必须**高于**、**低于**、**在范围内**还是**在范围外**阈值。
   2. 选择**数字**或**实体**：
      - **数字**：直接输入固定百分比，例如输入 `20` 表示 20%。对于**在范围内**或**在范围外**，需要同时输入下限和上限。
      - **实体**：使用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值：
        - 数字辅助元素：无需编辑自动化即可调整阈值。电池读数会与数字辅助元素的当前值进行比较。
        - 传感器：其当前读数会成为阈值，并随传感器变化自动更新。
        - 对于**在范围内**或**在范围外**，需要两个实体：一个用于下限，一个用于上限（例如两个独立的数字辅助元素）。
        - 如果没有数字辅助元素，可以选择**创建新的数字辅助元素**来创建一个。
7. 在**满足条件时通过**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
8. 选择**保存**。

### 界面中的选项

- **`阈值类型`**：实体必须达到的电池电量，条件才会通过。**高于**和**低于**是排他的：读数等于阈值时不会通过。**在范围内**包含两个边界：读数等于任一边界时通过。**在范围外**排除两个边界：读数等于任一边界时不会通过。选择**数字**可输入固定百分比（0–100），或选择**实体**使用传感器或数字辅助元素作为动态阈值。
- **`满足条件时通过`**：当以多个实体为目标时，控制结果如何组合：

  - **任意**：至少有一个目标实体满足阈值时条件通过（默认）。
  - **全部**：只有当所有目标实体都满足阈值时条件才通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件称为 `battery.is_level`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: battery.is_level
  target:
    entity_id: sensor.front_door_sensor_battery
  options:
    threshold:
      type: below
      value:
        number: 20
```

</details>

当前门传感器电池读数低于 20% 时，此条件通过。

要检查电池仍有充足电量：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: battery.is_level
  target:
    area_id: hallway
  options:
    threshold:
      type: above
      value:
        number: 50
    behavior: all
```

</details>

当走廊区域中每个使用电池的设备读数都高于 50% 时，此条件通过。

要检查电池处于健康的电量范围：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: battery.is_level
  target:
    entity_id:
      - sensor.front_door_sensor_battery
      - sensor.garden_camera_battery
  options:
    threshold:
      type: between
      value_min:
        number: 20
      value_max:
        number: 100
```

</details>

当至少有一个电池读数在 20% 到 100% 之间时，此条件通过。该范围包含两个边界。

要将数字辅助元素用作无需编辑自动化即可调整的动态阈值：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: battery.is_level
  target:
    entity_id: sensor.front_door_sensor_battery
  options:
    threshold:
      type: below
      value:
        entity: input_number.low_battery_alert_threshold
```

</details>

当前门传感器电池读数低于数字辅助元素的值时，此条件通过。

### YAML 中的选项

- **`threshold`**（`map`，必需）：实体必须达到的电池电量，条件才会通过：

  - `type: above`（排他）：设置最小值。读数必须严格高于阈值才能通过。提供 `value`，其中包含 `number` 键（0–100）或 `entity` 键。
  - `type: below`（排他）：设置最大值。读数必须严格低于阈值才能通过。提供 `value`，其中包含 `number` 键（0–100）或 `entity` 键。
  - `type: between`（包含）：定义范围。读数必须处于两个边界之间，或等于其中一个边界，才能通过。提供 `value_min` 和 `value_max`，各自包含 `number` 键或 `entity` 键。
  - `type: outside`（排他）：定义范围外。读数必须超出任一边界才能通过。提供 `value_min` 和 `value_max`，各自包含 `number` 键或 `entity` 键。

  对于 `number` 键，请使用百分比值（0–100）。对于 `entity` 键，请使用 `input_number`、`number` 或 `sensor` 实体。该实体必须使用 `%` 作为单位。如果单位不同或没有单位，条件不会通过。
- **`behavior`**（`string`，可选，默认 `any`）：当以多个实体为目标时，控制结果如何组合：

  - `any`：至少有一个目标实体满足阈值时条件通过。
  - `all`：只有当所有目标实体都满足阈值时条件才通过。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 battery level sensor。

- **实体**：一个特定的 battery level sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 battery level sensor。
- **区域**：某个房间或区域中的每个 battery level sensor。
- **楼层**：某个楼层上的每个 battery level sensor。
- **标签**：共享某个标签的每个 battery level sensor。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 battery level sensor。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 目标传感器必须具有电池设备类别。

- 处于 `unavailable` 或 `unknown` 状态的 Entities 会被跳过。使用 **Any** 时，只要其他目标 entities 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 entities 都匹配，条件才通过。如果所有目标 entities 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 电池电量以 0 到 100 的百分比表示。
- 此条件检查实体的当前电池读数。要对读数变化做出反应，请改用[电池电量已变化](/home-assistant/triggers/battery.level_changed/)或[电池电量越过阈值](/home-assistant/triggers/battery.level_crossed_threshold/)触发器。
- 当使用传感器作为动态阈值时，会在条件运行时读取其值。该阈值不会被持续跟踪；每次自动化触发时都会重新评估。
- 要概览电池实体的状态，请打开 [**维护**仪表盘](/home-assistant/dashboards/dashboards/#dashboards-only-shown-in-the-dashboard-list-by-default)。此仪表盘可让你快速查看哪些电池需要更换。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：电池电量低时跳过每周提醒

此自动化每周发送提醒来测试烟雾探测器，但仅当每个探测器仍有超过 25% 的电量时才会发送。如果任一电池电量低，则跳过提醒，以便你先更换电池。

- **触发器**：时间：每周日 10:00
- **条件**：电池电量（高于 25%）
  - **目标**：烟雾探测器电池
  - **满足条件时通过**：全部
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>感知电池电量的每周提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Weekly smoke detector test reminder"
  triggers:
    - trigger: time
      at: "10:00:00"
  conditions:
    - condition: time
      weekday:
        - sun
    - condition: battery.is_level
      target:
        label_id: smoke_detectors
      options:
        threshold:
          type: above
          value:
            number: 25
        behavior: all
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Time to test your smoke detectors."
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



- [电池正在充电](/home-assistant/conditions/battery.is_charging/)：测试一个或多个电池供电设备是否正在充电。




- [电池未在充电](/home-assistant/conditions/battery.is_not_charging/)：检查一个或多个电池供电设备是否未在充电。




- [电池电量低](/home-assistant/conditions/battery.is_low/)：测试一个或多个电池是否报告电量不足。




- [电池电量不低](/home-assistant/conditions/battery.is_not_low/)：测试一个或多个电池是否未报告电量过低。
