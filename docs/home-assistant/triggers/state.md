---
title: 状态已更改
trigger: state
domain: homeassistant
description: 当状态或某个属性发生更改时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - numeric_state
  - time
search: false
---

# 状态已更改

当您希望自动化对实体（entity）或其某个属性的更改做出反应时，**状态已更改**触发器非常有用。当您关心设备开启或关闭、门打开或关闭，或某人到家时，可以使用它。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 搜索并选择 **状态已更改** 触发器。
5. 在 **Entity** 中，选择 Home Assistant 应监视其状态或属性值的实体。
6. 可选：选择 **Add entity** 以监视其他实体。
7. 可选：在 **Attribute** 中，选择一个属性而不是主状态。
8. 可选：在 **From** 中，输入触发器触发前实体必须具有的状态（或属性值）。若要在实体从除某个状态以外的任何状态更改时触发，请选择 **Is not**，然后选择该状态。
9. 可选：在 **To** 中，输入触发器触发时实体必须具有的状态（或属性值）。若要在实体更改为除某个状态以外的任何状态时触发，请选择 **Is not**，然后选择该状态。
10. 可选：在 **For at least** 中，输入实体必须保持新状态（或保持新属性值）多长时间后触发器才触发。您可以使用 **Template** 代替 **Duration**。
11. 选择 **Save**。

### UI 中的选项

- **`Entity`**（必需）：要监视其状态或属性值的实体。
- **`Attribute`**（可选）：要监视的实体属性，而不是主状态。
- **`From`**（可选）：要匹配的起始状态或起始属性值。选择 **Is not** 可匹配除您所选状态之外的任何起始状态。
- **`To`**（可选）：要匹配的新状态或新属性值。选择 **Is not** 可匹配除您所选状态之外的任何新状态。
- **`For at least`**（可选）：触发器触发前，新状态或新属性值必须保持不变的时间。默认为 `0` 小时、`00` 分钟和 `00` 秒（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。



当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#state-triggers)。

在 YAML 中，使用 `trigger: state`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: state
  entity_id: binary_sensor.front_door
  to: "on"
```

</details>

当前门更改为 `on` 时，此自动化会运行。

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `state`。
- **`entity_id`**（`[string, list]`，必需）：要监视的实体的 ID，或多个实体的 ID 列表。
- **`from`**（`[string, list]`，可选）：要匹配的起始状态或起始属性值。可以使用单个状态、状态列表，或使用 `null` 匹配任何起始状态，同时忽略仅属性的更改。
- **`to`**（`[string, list]`，可选）：要匹配的新状态或新属性值。可以使用单个状态、状态列表，或使用 `null` 匹配任何新状态，同时忽略仅属性的更改。
- **`not_from`**（`[string, list]`，可选）：要排除的起始状态或起始属性值。可以使用单个状态或状态列表。
- **`not_to`**（`[string, list]`，可选）：要排除的新状态或新属性值。可以使用单个状态或状态列表。
- **`attribute`**（`string`，可选）：要监视的实体属性，而不是主状态。
- **`for`**（`[string, integer, map, template]`，可选，默认 `00:00:00`）：触发器触发前，新状态或新属性值必须保持不变的时间。当 `to` 中使用状态列表时，实体必须保持在其更改到的状态；更改为列表中的另一个状态会重新开始计时。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。也可以使用模板。有关所有接受的格式和模板的列表，请参阅 [Durations in automations and scripts](/home-assistant/docs/automation/durations/)。

## 触发器的目标

此触发器监视一个或多个实体：

- 使用 UI 选项 **Entity** 或 YAML 选项 `entity_id` 来监视一个实体。
- 在 UI 中选择 **Add entity** 并选择另一个实体，或在 YAML 中使用 `entity_id` 值列表，以监视多个实体。

## 温馨提示

- 如果您未设置 **From** 或 **To**（无论是 **Is** 还是 **Is not**，即 `from`、`to`、`not_from` 或 `not_to`），此触发器会在所有状态更改时触发。当仅有属性更改时也会触发。
- 如果您设置了 **From** 或 **To**（无论是 **Is** 还是 **Is not**，即 `from`、`to`、`not_from` 或 `not_to`），仅属性的更改不会触发此触发器。
- 在 UI 中，**From** 或 **To** 的 **Any state (ignoring attribute changes)** 意为"匹配任何状态，但仅在状态更改时"。在 YAML 中，这显示为 `from: null` 或 `to: null`（键存在，但值为空），这可防止仅属性的更改触发。这对于经常更新属性而主状态较少更改的传感器非常有用。
- **From** 和 **To** 各自要么匹配您选择的状态（**Is**），要么匹配除这些状态之外的所有状态（**Is not**），不能两者兼有。在 YAML 中，这意味着您不能将 `from` 与 `not_from` 组合，或将 `to` 与 `not_to` 组合。
- 如果您使用 **For at least**（`for`）选项，当 Home Assistant 重启或自动化重新加载时，计时器会重置。
- 如果您在 **To**（`to`）中使用多个状态并配合 **For at least**（`for`），实体必须在其更改到的状态中保持整个时间段。时间不会跨状态累加：从一个状态更改为另一个状态会重新开始计时。例如，使用 `to: ["off", "unavailable"]` 和 `for: "00:05:00"`，一盏灯先关闭 3 分钟，然后不可用 3 分钟，在 5 分钟后不会触发触发器。只有当灯不可用达到 5 分钟时才会触发。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：门保持打开 5 分钟时发送提醒

如果门保持打开的时间超过预期，此自动化会向您的手机发送消息。

- **触发器**：状态已更改
  - **Entity**：后门传感器（`binary_sensor.back_door`）
  - **To**：On
  - **For at least**：5 分钟
- **动作**：发送通知消息
  - **Target**：My Device（`notify.my_device`）

<details>
<summary>门未关闭提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Remind me when the back door stays open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.back_door
      to: "on"
      for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The back door has been open for 5 minutes."
```

</details>

</details>

### 自动化：某人到家时发送通知

如果您希望在某人到达时收到消息，此自动化会监视状态更改为 `home` 的情况。

- **触发器**：状态已更改
  - **Entity**：人员实体（`person.sam`）
  - **To**：Home
- **动作**：发送通知消息
  - **Target**：My Device（`notify.my_device`）

<details>
<summary>到家通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify me when Sam arrives home"
  triggers:
    - trigger: state
      entity_id: person.sam
      to: "home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Sam has arrived home."
```

</details>

</details>

### 自动化：传感器值停止变化时发送通知

如果您想知道传感器值在一段时间内没有变化，请将 **To** 设置为 **Any state (ignoring attribute changes)**，并将 **For at least** 设置为您希望等待的时间。

- **触发器**：状态已更改
  - **Entity**：功率传感器（`sensor.current_power`）
  - **To**：Any state (ignoring attribute changes)
  - **For at least**：30 分钟
- **动作**：发送通知消息
  - **Target**：My Device（`notify.my_device`）

<details>
<summary>传感器数值停止变化的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify me when power stops updating"
  triggers:
    - trigger: state
      entity_id: sensor.current_power
      to: null
      for: "00:30:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The power sensor value has not changed for 30 minutes."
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



- [数值状态越过阈值](/home-assistant/triggers/numeric_state/)：当数值越过阈值时触发。




- [时间](/home-assistant/triggers/time/)：在特定时间，或根据日期/时间辅助元素或时间戳样式的传感器触发。
