---
title: 状态
condition: state
domain: homeassistant
description: 测试实体或其某个属性是否具有特定状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - light.is_on
  - zone.in_zone
search: false
---

# 状态

**状态**条件检查某个实体当前是否具有特定状态。当自动化只应在某种情况下继续执行时，可以使用它。例如，只有当有人在家或门处于关闭状态时，自动化才继续执行。它适用于任何实体，也可以检查属性而不是主状态。

通过**至少持续**选项，条件还会检查实体保持该状态已有多长时间。例如，你可以检查门是否已关闭至少 10 分钟。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**状态**。
5. 在**实体**中，选择要检查的实体。
6. 可选：在**属性**中，选择要检查的属性而不是主状态。
7. 在**状态**中，选择实体必须具有的状态。要允许多个状态，请选择多个。
8. 可选：在**至少持续**中，输入实体必须保持该状态的时长。如果你选择了多个状态，则实体必须在整段时间内保持其中之一。如果你选择了**属性**，则**至少持续**不可用。
9. 选择**保存**。

### UI 中的选项

- **`Entity`**（必需）：要检查的实体。
- **`Attribute`**（可选）：要检查的实体属性，代替主状态。
- **`State`**（必需）：实体必须具有的状态或属性值。如果你选择了多个状态，只要实体具有其中之一，条件即通过。
- **`For at least`**（可选）：实体必须保持该状态的时长。如果你选择了多个状态，则实体必须在整段时间内保持其中之一。默认情况下，条件不检查时长。如果选择了**属性**，则不可用。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，使用 `condition: state`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: state
  entity_id: person.sam
  state: "home"
```

</details>

当 Sam 在家时，此条件通过。

### YAML 中的选项

- **`condition`**（`string`，必需）：条件类型。对于此条件，使用 `state`。
- **`entity_id`**（`[string, list]`，必需）：要检查的实体 ID 或实体 ID 列表。
- **`state`**（`[string, integer, float, boolean, list]`，必需）：实体必须具有的状态或属性值。使用列表可以允许多个状态。除了固定值之外，你还可以使用 `input_boolean`、`input_datetime`、`input_number`、`input_select` 或 `input_text` 辅助元素（helper）的实体 ID。此时条件将与该辅助元素的当前状态进行比较。主状态始终是文本。属性值保留其自身的类型，因此应以相同的方式书写。例如，数字或 `true` 不加引号。
- **`attribute`**（`string`，可选）：要检查的实体属性，代替主状态。
- **`match`**（`string`，可选，默认 `all`）：当检查多个实体时，是所有实体（`all`）还是至少其中一个（`any`）必须具有该状态。此选项仅在 YAML 中可用。
- **`for`**（`[string, integer, map, template]`，可选）：实体必须保持该状态的时长。对于状态列表，实体必须在整段时间内保持其中之一。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。你可以使用模板。不能与 `attribute` 或作为状态的辅助元素实体组合使用。有关所有接受的格式和模板，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

你可以在 `for` 的时间段映射中使用模板。
Home Assistant 在测试条件时会计算这些模板。
在此示例中，它从 number 辅助元素获取分钟数和秒数。
如果辅助元素设置为 5 和 30，则实体必须已保持指定状态至少 5 分 30 秒。

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: state
  entity_id: device_tracker.paulus
  state: "home"
  for:
    minutes: "{{ states('input_number.lock_min') | int }}"
    seconds: "{{ states('input_number.lock_sec') | int }}"
```

</details>

以下示例在灯已 `off` 至少 10 分钟，或 `unavailable` 至少 10 分钟时通过。如果灯从 `off` 变为 `unavailable`，则 10 分钟重新开始计算：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: state
  entity_id: light.hallway
  state:
    - "off"
    - "unavailable"
  for: "00:10:00"
```

</details>

以下示例在两个运动传感器中至少有一个检测到运动时通过：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: state
  entity_id:
    - binary_sensor.motion_sensor_left
    - binary_sensor.motion_sensor_right
  match: any
  state: "on"
```

</details>

如果属性值本身是一个列表，请将该列表放入另一个列表中。否则，条件会将这些值读取为多个可能的状态。以下示例仅在 `fan_modes` 属性恰好为 `["auto", "low"]` 时通过：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: state
  entity_id: climate.living_room_thermostat
  attribute: fan_modes
  state:
    - - "auto"
      - "low"
```

</details>

## 条件的目标

此条件检查一个或多个实体：

- 使用 UI 选项**实体**或 YAML 选项 `entity_id` 来检查一个实体。
- 要检查多个实体，请在 YAML 中使用 `entity_id` 值列表。在 UI 中，为每个实体添加一个**状态**条件。

## 需要了解的信息

- 该条件会精确比较状态。要检查实体是否不可用（`unavailable`）或处于未知状态（`unknown`），请选择或输入这些状态。否则，不可用的实体不会通过。
- 如果实体不存在，条件将失败并报错。错误显示在[追踪](/home-assistant/docs/automation/testing/#traces)中。
- 如果你使用辅助元素实体作为状态，而该辅助元素不存在，条件将失败并报错。错误显示在追踪中。
- 如果你选择的**属性**是实体所没有的，条件将不会通过。
- 对于多个状态，**至少持续**（`for`）检查实体保持其当前状态的时长。时间不会跨状态累加：当实体从一个所选状态变为另一个时，时间重新开始计算。例如，状态为**关闭**和**不可用**且**至少持续**设置为 5 分钟时，一盏先关闭 3 分钟然后不可用 3 分钟的灯不会通过。
- 如果你选择了**属性**，则**至少持续**不可用。使用辅助元素实体作为状态时，Home Assistant 会在你保存自动化时显示错误。
- Home Assistant 重启后，**至少持续**从实体重新加载的时刻开始计算。
- 要检查特定类型的实体，诸如[灯已打开](/home-assistant/conditions/light.is_on/)之类的条件可能更容易设置。有关所有条件，请参阅[可用条件列表](/home-assistant/conditions/)。
- 要检查数值是否高于或低于某个限制，请使用[数值状态](/home-assistant/conditions/numeric_state/)条件。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：仅当有人在家时发送洗衣通知

当洗衣机完成时，此自动化会发送通知，但仅当 Sam 在家可以取出衣物时才发送。

- **触发器**：状态改变
  - **实体**：洗衣机运行中（`binary_sensor.washing_machine_running`）
  - **从**：运行中
  - **到**：未运行
- **条件**：状态
  - **实体**：Sam（`person.sam`）
  - **状态**：在家
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>有人在家时发送洗衣通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Laundry is done"
  triggers:
    - trigger: state
      entity_id: binary_sensor.washing_machine_running
      from: "on"
      to: "off"
  conditions:
    - condition: state
      entity_id: person.sam
      state: "home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The laundry is done."
```

</details>

</details>

### 自动化：夜间在前门已关闭一段时间后将其上锁

在 23:00，此自动化会锁上前门，但仅当门已关闭至少 10 分钟时才执行。这 10 分钟确保在门上锁时没有人还在进出。

- **触发器**：时间
  - **在时间**：23:00:00
- **条件**：状态
  - **实体**：前门（`binary_sensor.front_door`）
  - **状态**：已关闭
  - **至少持续**：10 分钟
- **动作**：上锁
  - **目标**：前门锁（`lock.front_door`）

<details>
<summary>夜间锁前门的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lock the front door at night"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: state
      entity_id: binary_sensor.front_door
      state: "off"
      for: "00:10:00"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.front_door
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



- [灯已打开](/home-assistant/conditions/light.is_on/)：测试一个或多个灯当前是否已打开。




- [位于地理位置区域中](/home-assistant/conditions/zone.in_zone/)：测试一个或多个人或设备追踪器是否位于某个地理位置区域中。
