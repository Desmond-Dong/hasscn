---
title: 时间
trigger: time
domain: homeassistant
description: 在特定时间，或根据日期/时间辅助元素或时间戳样式的传感器触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - time_pattern
  - state
search: false
---

# 时间

当您希望自动化在特定时间运行时，**时间**触发器非常有用。它适用于日常例程、基于日期的提醒，或跟随辅助元素（helper）或时间戳传感器的自动化。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要添加的触发器类型。
5. 选择**时间**。
6. 选择一个固定时间，或选择一个日期/时间辅助元素或时间戳传感器。
7. 可选：在**星期几**下，将触发器限制为特定的几天。
8. 选择**保存**。

### UI 中的选项

- **`At time`**：Home Assistant 应使用的时间或基于时间的实体。
- **`Days of the Week`**：可选的星期几过滤条件。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。



当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#time-triggers)。

在 YAML 中，使用 `trigger: time`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: time
  at: "07:00:00"
```

</details>

这会在每天早上 7:00 运行。

### YAML 中的选项

- **`trigger`**（`string`，必需）：触发器类型。对于此触发器，使用 `time`。
- **`at`**（`string`，必需）：触发的时间。您可以使用时间字符串、`input_datetime` 实体、时间戳传感器、包含 `entity_id` 和 `offset` 的映射、受限模板，或一个列表。
- **`weekday`**（`string`，可选）：可选的星期几过滤条件，使用 `mon`、`tue`、`wed`、`thu`、`fri`、`sat` 或 `sun`。

在 YAML 中，`at` 支持固定时间字符串、[`input_datetime`](/home-assistant/integrations/input_datetime/)、时间戳传感器、包含 `entity_id` 和 `offset` 的映射、受限模板，或混合这些格式的列表。

对于固定时间字符串，请使用 `HH:MM` 或 `HH:MM:SS`。如果省略秒，Home Assistant 会使用 `:00`。

当您使用 [`input_datetime`](/home-assistant/integrations/input_datetime/) 时，触发器的行为取决于该辅助元素的配置方式：

- 仅时间的辅助元素会在每天的该时间触发。
- 仅日期的辅助元素会在该日期的午夜触发一次。
- 同时包含日期和时间的辅助元素会在该日期和时间触发一次。

当您使用带有 `entity_id` 和 `offset` 的时间戳传感器时，Home Assistant 会将偏移量加到该传感器的时间上。使用负偏移量可以在传感器时间之前运行。

您还可以在 `at` 中提供多个值。YAML 列表可以组合固定时间、辅助元素、时间戳传感器以及实体加偏移量的映射。

`at` 中也支持[受限模板](/home-assistant/docs/templating/limited-templates/)。Home Assistant 会在触发器设置时对它们进行求值。

`weekday` 选项接受单个星期几（如 `mon`）或星期几的列表。它适用于所有受支持的 `at` 格式，包括 `input_datetime` 实体。

## 背景知识

- 您可以使用固定时间、日期/时间辅助元素或时间戳样式的传感器。
- 如果源实体的状态为 `unknown` 或 `unavailable`，触发器会等待直到它再次具有有效值。
- YAML 还支持在一个触发器中使用多个 `at` 值。
- 对于基于实体的时间，如果源实体在偏移量到达之前更新，则正偏移量可能永远不会触发。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

对于此触发器，没有可更改的目标实体。要测试它，请将触发器设置为未来几分钟，或使用一个可以从 UI 中调整的辅助元素。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在工作日早上 7:00 打开灯

如果您想要一个简单的工作日例程，此自动化会在每个工作日的早晨打开一盏灯。

- **触发器**：时间
  - **时间**：`07:00:00`
  - **星期几**：周一至周五
- **动作**：打开灯

<details>
<summary>工作日灯光计划的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on the kitchen light on weekday mornings"
  triggers:
    - trigger: time
      at: "07:00:00"
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: light.turn_on
      target:
        entity_id: light.kitchen
```

</details>

</details>

### 自动化：当辅助元素的时间到达时发送提醒

如果您在 辅助元素 中存储了提醒时间，此自动化可以在该时间到达时通知您。该辅助元素必须单独创建。

- **触发器**：时间
  - **时间**：提醒辅助元素
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>基于辅助元素的提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Send my daily reminder"
  triggers:
    - trigger: time
      at: input_datetime.daily_reminder
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "It is time for your daily reminder."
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



- [时间模式](/home-assistant/triggers/time_pattern/)：按定义的时间间隔周期性触发。




- [状态已更改](/home-assistant/triggers/state/)：当状态或某个属性发生更改时触发。
