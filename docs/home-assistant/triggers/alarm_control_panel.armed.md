---
title: 警报已布防
trigger: alarm_control_panel.armed
domain: alarm_control_panel
description: 当一个或多个警报布防时触发，无论布防模式如何。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - alarm_control_panel.armed_away
  - alarm_control_panel.armed_home
  - alarm_control_panel.armed_night
  - alarm_control_panel.armed_vacation
search: false
---

# 警报已布防

**警报已布防**（Alarm armed）触发器在警报控制面板实体布防后触发，无论布防模式如何。它涵盖离家、在家、夜间、度假以及您的警报支持的任何其他布防状态。当您希望单个自动化在房屋被布防的瞬间做出响应时使用它，例如关闭所有灯光、锁定前门，或向手机发送警报已设置的快速确认。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择您要监控的对象。在 **By target** 下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择 **Alarm armed**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制当目标为多个警报面板时触发器的行为。
7. 在 **For at least** 下，设置警报必须保持布防多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **Save**。

### UI 中的选项

- **`Trigger when`**（可选，默认 `Each`）：当目标为多个警报面板时，控制触发器何时触发。选择 **Each** 表示每次任何目标面板布防时都触发，**First** 表示仅当组中第一个面板布防时触发，或 **All** 表示仅在所有目标面板都布防后才触发。
- **`For at least`**：警报必须保持布防多长时间后触发器才触发。设置为零则立即触发。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `alarm_control_panel.armed`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: alarm_control_panel.armed
  target:
    entity_id: alarm_control_panel.home_alarm
```

</details>

每当 `alarm_control_panel.home_alarm` 转换到任何布防状态时都会触发。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `each`）：当目标为多个警报面板时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：状态在触发前必须保持的时长。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 alarm_control_panel 实体。

- **实体**：一个特定的 alarm_control_panel 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 alarm_control_panel 实体。
- **区域**：某个房间或区域中的所有 alarm_control_panel 实体。
- **楼层**：某个楼层上的所有 alarm_control_panel 实体。
- **标签**：共享某个标签的所有 alarm_control_panel 实体。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 alarm_control_panel 实体。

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

- 触发器仅在警报面板从已知的有效状态转换时触发。如果警报面板从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 此触发器响应_任何_布防模式。如果您只想对特定模式做出反应，请改用[离家布防](/home-assistant/triggers/alarm_control_panel.armed_away/)、[在家布防](/home-assistant/triggers/alarm_control_panel.armed_home/)、[夜间布防](/home-assistant/triggers/alarm_control_panel.armed_night/)或[度假布防](/home-assistant/triggers/alarm_control_panel.armed_vacation/)。
- 将此触发器与通知动作配对，以便无论使用何种模式，只要有人布防警报，就确认警报已设置。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：警报布防时锁定前门并关闭客厅灯光

当有人以任何模式布防警报时，房屋进入锁定状态。前门上锁，客厅灯光关闭，您会收到一切已安全的快速确认。

- **触发器**：警报已布防
  - **目标**：家庭警报面板
  - **触发时机**：Each
  - **至少持续**：00:00:00
- **动作**：锁定锁
  - **目标**：前门
- **动作**：关闭灯
  - **目标**：客厅灯光

<details>
<summary>布防时锁定全屋的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lock down when alarm is armed"
  triggers:
    - trigger: alarm_control_panel.armed
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.front_door
    - action: light.turn_off
      target:
        area_id: living_room
```

</details>

</details>

### 自动化：任何警报布防时发送确认通知

您想知道警报已设置，尤其是当家中其他人布防时。此自动化会在家中任何警报面板布防的瞬间向您的手机发送快速通知。

- **触发器**：警报已布防
  - **目标**：所有警报面板（按标签）
  - **触发时机**：Each
  - **至少持续**：00:00:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>布防确认通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Confirm alarm armed"
  triggers:
    - trigger: alarm_control_panel.armed
      target:
        label_id: alarm_panels
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The alarm has been armed."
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



- [警报离家布防](/home-assistant/triggers/alarm_control_panel.armed_away/)：当一个或多个警报切换为离家布防模式时触发。




- [警报在家布防](/home-assistant/triggers/alarm_control_panel.armed_home/)：当一个或多个警报进入在家布防模式时触发。




- [报警控制器夜间布防](/home-assistant/triggers/alarm_control_panel.armed_night/)：当一个或多个报警控制器进入夜间布防状态时触发。




- [警报布防度假模式](/home-assistant/triggers/alarm_control_panel.armed_vacation/)：当一个或多个警报切换到度假模式布防状态时触发。
