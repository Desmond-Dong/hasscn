---
title: 电池电量不再低
trigger: battery.no_longer_low
domain: battery
description: 在一个或多个电池传感器停止报告电池电量低之后触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - battery.became_low
search: false
---

# 电池电量不再低

当电池传感器停止报告电池电量低时，**电池电量不再低**触发器就会触发。这种情况发生在更换电池之后，或者对于可充电设备，当电池充电回升到低电量阈值以上时。

使用**电池电量不再低**来确认设备在维护后已可再次使用、恢复在低电量状态下暂停的自动化，或记录设备电池恢复到健康水平的时间。

要查看所有电池实体的状态概览，请打开[![Open **维护**仪表盘 in your Home Assistant instance.](https://my.home-assistant.io/badges/maintenance.svg)](https://my.home-assistant.io/redirect/maintenance/)。该仪表盘可让您快速查看哪些电池需要更换。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**电池电量不再低**：

1. 前往[![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的电池供电设备所在的区域（例如走廊或花园）。您也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**电池电量不再低**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制多个传感器作为目标时触发器的行为。
7. 在**至少持续**下，输入传感器必须保持报告正常电池水平多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

- **`Trigger when`**（可选，默认 `Each`）：当多个电池传感器作为目标时，控制触发器何时触发：

  - **每个**（默认）：每当任何目标传感器停止报告电池电量低时触发。
  - **第一个**：仅当第一个目标传感器停止报告电池电量低时触发。
  - **全部**：仅在所有目标传感器都停止报告电池电量低之后触发。
- **`For at least`**（可选）：传感器必须保持报告正常电池水平多长时间后触发器才会触发。默认为 `0` 小时、`00` 分钟和 `00` 秒（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**电池电量不再低**被称为 `battery.no_longer_low`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: battery.no_longer_low
  target:
    entity_id: binary_sensor.front_door_lock_battery
```

</details>

这会在 `binary_sensor.front_door_lock_battery` 停止报告电池电量低的瞬间触发。

要监控房间内的所有电池传感器，并在其中任何一个恢复正常水平时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: battery.no_longer_low
  target:
    area_id: living_room
```

</details>

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `each`）：当多个电池传感器作为目标时，控制触发器何时触发：

  - `each`：每当任何目标传感器停止报告电池电量低时触发。
  - `first`：仅当第一个目标传感器停止报告电池电量低时触发。
  - `all`：仅在所有目标传感器都停止报告电池电量低之后触发。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：传感器必须保持报告正常电池水平多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 low battery sensor。

- **实体**：一个特定的 low battery sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 low battery sensor。
- **区域**：某个房间或区域中的所有 low battery sensor。
- **楼层**：某个楼层上的所有 low battery sensor。
- **标签**：共享某个标签的所有 low battery sensor。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 low battery sensor。

### 触发器变量

当触发器响应时，`trigger` 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。

以下触发器专用变量可用：

- `trigger.entity_id`：使触发器响应的实体的实体 ID。
- `trigger.from_state`：该实体的上一个状态对象。
- `trigger.to_state`：该实体的新状态对象。
- `trigger.for`：表示触发条件被满足时长的 Timedelta 对象（如适用）。

例如，在动作中使用 `{{ trigger.to_state.name }}`，以便在通知中包含使触发器响应的实体的名称。

`trigger` 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了包含多个实体的区域、楼层或标签）时，**触发时机**选项控制触发器如何响应：

- **每个**（默认）：只要任意一个目标实体发生状态变化，触发器就会触发。例如，如果你监控客厅里的三个移动传感器，当有人经过传感器 1 时，自动化就会触发。片刻之后，当他们经过传感器 2 时，它会再次触发。每一个单独的事件都会被计入。
- **首个**：触发器只在目标组中的第一次状态变化时触发，然后会一直等待，直到所有目标实体都不再处于该状态后才会再次触发。例如，如果你监控同样的三个移动传感器，当第一个传感器检测到移动（有人进入了房间）时，自动化就会触发。之后另外两个传感器的触发会被忽略，因此每次"有人走进来"事件你只会收到一条通知，而不是三条。
- **全部**：触发器只在组中最后一个目标实体触发之后才会触发，也就是说，此时所有实体都已处于预期状态。例如，如果你监控客厅、卧室和走廊的灯，只有当这三个灯全部关闭时，自动化才会触发。这对于"只有当楼层上的所有灯都关闭后才启动扫地机器人"之类的场景非常有用，这样你就能确定房间里确实没有人了。

## 良好实践

- 使用带有电池设备类别的二进制传感器实体。
- 何为"低"取决于设备及其集成。电池二进制传感器由设备或其集成控制，而不是由 Home Assistant 控制。
- 对于电池百分比传感器，请改用[电池电量越过阈值](/home-assistant/triggers/battery.level_crossed_threshold/)。
- 将此触发器与[电池电量变为低](/home-assistant/triggers/battery.became_low/)结合使用，可构建完整的低电量工作流程：在设备电量变低时发出警报，并在恢复正常时进行确认或记录。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：记录设备电池恢复健康的时间

更换电池或为设备充电后，了解传感器已恢复正常会很有用。当前门锁电池停止报告电量低时，此自动化会发送通知，确认更换成功。

- **触发器**：电池电量不再低
  - **目标**：前门锁电池实体
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>电池电量恢复通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when front door lock battery is no longer low"
  triggers:
    - trigger: battery.no_longer_low
      target:
        entity_id: binary_sensor.front_door_lock_battery
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Front door lock battery is no longer low. Good to go."
```

</details>

</details>
