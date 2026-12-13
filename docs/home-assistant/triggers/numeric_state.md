---
title: 数值状态越过阈值
trigger: numeric_state
domain: homeassistant
description: 当数值越过阈值时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - state
  - time
search: false
---

# 数值状态越过阈值

**数值状态越过阈值**（Numeric state crossed threshold）触发器是一个通用触发器，用于在数值越过阈值时作出反应。当你需要监视精确的数值状态或属性值，或者可视化自动化编辑器没有提供以你想监视的内容命名的触发器时，可以使用它。

如果可视化自动化编辑器显示了以你关心的测量项命名的触发器，请改用那个。例如，温度读数请使用 [Temperature crossed threshold](/home-assistant/triggers/temperature.crossed_threshold/)，功率读数请使用 [Power crossed threshold](/home-assistant/triggers/power.crossed_threshold/)。这些触发器以后更易读，并且可以自动处理兼容的单位。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 搜索并选择 **Numeric state crossed threshold** 触发器。
5. 在 **Entity** 中，选择你希望 Home Assistant 监视其数值的实体（entity）。
6. 可选：选择 **Add entity** 以选择其他你希望 Home Assistant 监视其数值的实体。
7. 可选：在 **Attribute** 中，选择一个属性来代替主状态。
8. 在 **Above** 中输入一个数字，仅当数值状态或属性的值高于该数字时才触发。除了 **Fixed number**，你还可以选择 **Value of an entity**，然后从列表中选择一个实体。这样，当数值状态或属性的值高于所选实体的值时就会触发。
9. 在 **Below** 中输入一个数字，仅当数值状态或属性的值低于该数字时才触发。除了 **Fixed number**，你还可以选择 **Value of an entity**，然后从列表中选择一个实体。这样，当数值状态或属性的值低于所选实体的值时就会触发。
10. 设置 **Above**、**Below** 或两者都设置。如果两者都设置，当数值状态或属性的值进入两者之间的范围时，触发器就会作出反应。
11. 可选：在 **Value template** 中，输入一个用于计算数值的模板。
12. 可选：在 **For at least** 中，输入数值状态或属性值必须保持不变或保持在配置的阈值范围内多长时间后触发器才触发。你可以选择 **Template** 而不是 **Duration** 来输入模板。
13. 选择 **Save**。

### 界面中的选项

- **`Entity`**（必需）：要监视其数值状态或属性值的实体。
- **`Attribute`**（可选）：要评估的实体属性，代替主状态。
- **`Above`**（可选）：数值状态或属性值的下限阈值。使用 **Fixed number** 或 **Value of an entity**。你必须设置 **Above**、**Below** 或两者。
- **`Below`**（可选）：数值状态或属性值的上限阈值。使用 **Fixed number** 或 **Value of an entity**。你必须设置 **Above**、**Below** 或两者。
- **`Value template`**（可选）：用于计算数值的模板。
- **`For at least`**（可选）：数值状态或属性的值必须保持不变或保持在配置的阈值范围内的时间长度。默认为 `0` 小时、`00` 分钟和 `00` 秒（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。



当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#numeric-state-triggers)。

在 YAML 中，使用 `trigger: numeric_state`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: numeric_state
  entity_id: sensor.outdoor_temperature
  above: 30
```

</details>

当室外温度从 30 或以下越过到 30 以上时，此自动化会运行。

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `numeric_state`。
- **`entity_id`**（`[string, list]`，必需）：要监视其数值状态或属性值的实体。
- **`above`**（`string`，可选）：下限阈值。可以使用数字或实体 ID。你必须设置 `above`、`below` 或两者。
- **`below`**（`string`，可选）：上限阈值。可以使用数字或实体 ID。你必须设置 `above`、`below` 或两者。
- **`attribute`**（`string`，可选）：要评估的属性，代替主状态。
- **`value_template`**（`string`，可选）：用于计算数值的模板。
- **`for`**（`[string, integer, map, template]`，可选，默认 `00:00:00`）：数值状态或属性的值必须保持不变或保持在配置的阈值范围内的时间长度。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。默认为 `00:00:00`（立即触发）。你也可以使用模板。有关所有接受的格式和模板的列表，请参阅 [Durations in automations and scripts](/home-assistant/docs/automation/durations/)。

## 触发器的目标

此触发器监视在界面选项 **Entity** 和 **Add entity** 中选择的一个或多个实体，或在 YAML 中使用 `entity_id` 选项指定的实体。每个选定的实体必须提供数值状态，或在你选择的属性中提供数值。

- 使用单个 **Entity**（`entity_id`）来监视一个实体。
- 选择 **Add entity**，或在 YAML 中使用 `entity_id` 值列表，来监视多个实体。

## 需要了解的信息

- 此触发器在值越过阈值时触发。当值保持在阈值的同一侧时，它不会持续触发。
- 如果你同时设置了 **Above** 和 **Below**，当值进入该范围时触发器会触发。
- 此触发器比较你输入的原始数值。它不会在单位之间进行转换。对于带单位的测量项，如果有以该测量项命名的触发器，请使用它。
- 如果你在 **Above**（`above`）或 **Below**（`below`）中使用了实体，Home Assistant 仅在被监视的实体更新时，才将被监视实体的值与该实体的值进行比较。
- 如果你使用了 **For at least**（`for`），当 Home Assistant 重启或自动化重新加载时，计时器会重置。
- 当你使用 `value_template` 时，`state` 变量是你通过 `entity_id` 选择的实体的[状态对象](/home-assistant/docs/configuration/state_object)。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当冰柜变得太热时发送通知

如果冰柜温度升到安全值以上，此自动化会向你的手机发送一条消息。

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Freezer temperature sensor (`sensor.freezer_temperature`)
  - **Above**: `-10`
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

<details>
<summary>冷冻柜温度告警的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert when the freezer gets too warm"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.freezer_temperature
      above: -10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The freezer temperature is above -10°C."
```

</details>

</details>

### 自动化：当电池电量持续偏低 30 分钟时提醒我

如果电池供电的设备在一段时间内保持在设定水平以下，此自动化会提醒你充电或更换电池。

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Door lock battery sensor (`sensor.front_door_lock_battery`)
  - **Below**: `20`
  - **For at least**: 30 minutes
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

<details>
<summary>低电量提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Remind me when the door lock battery stays low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.front_door_lock_battery
      below: 20
      for: "00:30:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front door lock battery has been below 20% for 30 minutes."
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



- [状态已更改](/home-assistant/triggers/state/)：当状态或某个属性发生更改时触发。




- [时间](/home-assistant/triggers/time/)：在特定时间，或根据日期/时间辅助元素或时间戳样式的传感器触发。
