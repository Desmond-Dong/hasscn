---
title: 照度越过阈值
trigger: illuminance.crossed_threshold
domain: illuminance
description: 当一个或多个照度值越过阈值时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - illuminance.changed
  - illuminance.detected
  - illuminance.cleared
search: false
---

# 照度越过阈值

**照度越过阈值**（Illuminance crossed threshold）触发器在光照读数越过您定义的区域时触发。支持的场景包括：露台传感器在太阳出来时读数升到 30,000 lx 以上、办公桌传感器在办公室变暗时读数降到 200 lx 以下，或读数脱离该范围。

使用**照度越过阈值**可以在阳光过强时自动控制窗帘、在房间过暗时打开灯光，或协调对特定光照水平作出响应的设备。越过阈值的实体必须是照度传感器。您可以使用带有照度设备类别的数字实体（number entity）作为阈值。

当您针对多个实体时，触发器的**触发时机**（Trigger when）选项控制其何时触发。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**照度越过阈值**：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**（When）部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**（By target）下（参见[目标](#targets)），选择您的光照传感器所在的区域（例如办公室或露台）。您也可以选择设备、特定实体或标签。
5. 在该目标显示的触发器中，选择**照度越过阈值**。
6. 在**阈值类型**（Threshold type）下，配置读数必须进入的区域，触发器才会触发：
   - 选择**高于**（Above）或**低于**（Below）并输入一个值，在读数越过该水平时触发。
   - 选择**在范围内**（In range）并输入下限和上限，在读数从外部进入该范围时触发。
   - 选择**在范围外**（Outside range）并输入下限和上限，在读数离开该范围（越过任一边界）时触发。
   - 对于每个选项，您可以输入以 lux 为单位的固定值、选择传感器实体、选择数字实体，或选择[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。如果您还没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 在**触发时机**（Trigger when）下（参见[行为](#behavior-with-multiple-targets)），选择**每个**（Each）、**首个**（First）或**全部**（All），以控制针对多个实体时触发器的行为。
8. 在**至少持续**（For at least）下，设置读数必须超过阈值多长时间后触发器才触发。保持为零则立即触发。
9. 选择**保存**。

### 界面中的选项

- **`Threshold type`**：控制哪些阈值越越会触发触发器：

  - **高于**（Above）（排他）：在读数越过并严格高于阈值时触发。读数等于阈值不算越过。
  - **低于**（Below）（排他）：在读数越过并严格低于阈值时触发。读数等于阈值不算越过。
  - **在范围内**（In range）（包含）：在读数越过进入该范围时触发。读数等于任一边界视为在范围内。
  - **在范围外**（Outside range）（排他）：在读数越过离开该范围时触发。读数等于任一边界仍视为在范围内。

  对于每种模式，您可以输入以 lux 为单位的固定值，或引用传感器实体、数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
- **`Trigger when`**（可选）：当针对多个实体时，控制触发器何时触发：

  - **每个**（Each）：任何目标实体每次越过阈值时都触发。
  - **首个**（First）：仅在第一次越过时触发。
  - **全部**（All）：仅在所有目标实体都越过阈值后触发。

  这对应于 YAML 中的 `behavior` 字段。默认为**每个**（Each）。
- **`For at least`**：读数必须超过阈值多长时间后触发器才触发。有助于避免因短暂的光照波动而触发。例如，设置为 `0:05:00` 表示仅在读数超过阈值持续 5 分钟后才触发。默认为 `0`（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，**照度越过阈值**表示为 `illuminance.crossed_threshold`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: illuminance.crossed_threshold
  target:
    entity_id: sensor.office_illuminance
  options:
    threshold:
      type: below
      value:
        number: 200
```

</details>

只要办公室照度传感器降到 200 lx 以下，就会触发。

要在读数离开舒适的阅读范围（升到 750 lx 以上或降到 300 lx 以下）时触发：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: illuminance.crossed_threshold
  target:
    entity_id:
      - sensor.office_illuminance
      - sensor.study_illuminance
  options:
    threshold:
      type: outside
      value_min:
        number: 300
      value_max:
        number: 750
```

</details>

只要任一照度传感器越过阅读范围之外，就会触发。

要使用数字辅助元素作为动态阈值，无需编辑自动化即可调整：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: illuminance.crossed_threshold
  target:
    label_id: outdoor_light_sensors
  options:
    threshold:
      type: above
      value:
        entity: input_number.brightness_alert_threshold
    behavior: first
```

</details>

当第一个室外照度传感器越过数字辅助元素中设置的阈值时触发。

### YAML 中的选项

- **`threshold`**（`map`，必需）：定义触发触发器的阈值越过的映射：

  - `type: above`（排他）：设置最小值。在读数越过并严格高于 `value` 时触发。读数等于 `value` 不算越过。`value` 可使用 `number` 键（以 lux 为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: below`（排他）：设置最大值。在读数越过并严格低于 `value` 时触发。读数等于 `value` 不算越过。`value` 可使用 `number` 键（以 lux 为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: between`（包含）：定义一个范围。在读数越过进入该范围时触发。读数等于任一边界视为在范围内。提供 `value_min` 和 `value_max`，各自使用 `number` 键（以 lux 为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  - `type: outside`（排他）：定义一个范围外条件。在读数越过离开该范围时触发。读数等于任一边界仍视为在范围内。提供 `value_min` 和 `value_max`，各自使用 `number` 键（以 lux 为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。

  例如：

  ```yaml
  threshold:
    type: above
    value:
      number: 30000
  ```
- **`behavior`**（`string`，可选，默认 `each`）：当针对多个实体时，控制触发器何时触发：

  - `each`（默认）：任何目标实体每次越过阈值时都触发。
  - `first`：仅在第一次越过阈值时触发。
  - `all`：仅在所有目标实体都越过阈值后触发。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：读数必须超过阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示仅在读数超过阈值持续 5 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 illuminance sensor。

- **实体**：一个特定的 illuminance sensor，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 illuminance sensor。
- **区域**：某个房间或区域中的所有 illuminance sensor。
- **楼层**：某个楼层上的所有 illuminance sensor。
- **标签**：共享某个标签的所有 illuminance sensor。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 illuminance sensor。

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

## 了解更多

- 使用带有照度设备类别的传感器。
- 照度以 lux（lx）为单位。供参考：明亮的办公室约为 500 lx，间接日光为数千 lx，直射阳光可超过 100,000 lx。
- 如果您使用实体作为阈值，其实体必须使用 `lx` 作为单位。如果单位不同或没有单位，触发器不会响应。
- 数字实体支持适用于阈值，而不适用于被检查的目标。数字实体必须使用照度设备类别。
- **高于**（Above）和**低于**（Below）仅在越过的那一刻触发。一旦读数高于阈值，触发器不会再次触发，直到读数回落到阈值以下并再次越过。
- **在范围内**（`between`）在读数从边界外移动到边界内时触发。**在范围外**（`outside`）在读数从边界内移动越过任一边界时触发。
- 如果您还想对越过之间的较小波动作出反应，可将此触发器与[照度变化](/home-assistant/triggers/illuminance.changed/)配合使用。
- 使用**至少持续**来忽略短暂的光照波动，例如云层飘过或有人短暂遮挡室外传感器。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：办公室变暗时打开台灯

当办公室照度降到 200 lx 以下并保持至少一分钟时，打开台灯。

- **触发器**：照度越过阈值
  - **目标**：办公室照度传感器
  - **阈值类型**：低于 200 lx
  - **至少持续**：00:01:00
- **动作**：打开灯
  - **目标**：light.desk_lamp

<details>
<summary>天黑时开启台灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Desk lamp on when office gets dark"
  triggers:
    - trigger: illuminance.crossed_threshold
      target:
        entity_id: sensor.office_illuminance
      options:
        threshold:
          type: below
          value:
            number: 200
        for: "00:01:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.desk_lamp
```

</details>

</details>

### 自动化：烈日下关闭露台百叶窗

当露台照度升到 30,000 lx 以上并持续至少 5 分钟时关闭百叶窗，以保护露台家具。

- **触发器**：照度越过阈值
  - **目标**：露台照度传感器
  - **阈值类型**：高于 30000 lx
  - **至少持续**：00:05:00
- **动作**：关闭遮罩
  - **目标**：cover.patio_blinds

<details>
<summary>强光下关闭露台窗帘的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Close patio blinds in bright sun"
  triggers:
    - trigger: illuminance.crossed_threshold
      target:
        area_id: patio
      options:
        threshold:
          type: above
          value:
            number: 30000
        for: "00:05:00"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.patio_blinds
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::










## 相关触发器

探索相关触发器：



- [照度变化](/home-assistant/triggers/illuminance.changed/)：当一个或多个照度值发生变化时触发。




- [检测到光照](/home-assistant/triggers/illuminance.detected/)：当一个或多个光照传感器开始检测到光照时触发。




- [光照解除](/home-assistant/triggers/illuminance.cleared/)：当一个或多个光照传感器停止检测到光照时触发。
