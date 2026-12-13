---
title: 卫星开始聆听
trigger: assist_satellite.listening
domain: assist_satellite
description: 在一个或多个 Assist 卫星开始聆听语音命令后触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_triggers:
  - assist_satellite.processing
  - assist_satellite.responding
  - assist_satellite.idle
search: false
---

# 卫星开始聆听

**Satellite started listening** 触发器在一个或多个 Assist 卫星 实体 转换到聆听状态时触发。这会在检测到唤醒词后立即发生，此时卫星会打开麦克风以捕获语音命令。

使用它可以在语音交互开始的时刻自动执行动作。例如，创建一个自动化来打开指示灯以表明卫星正在聆听，暂停媒体播放以便卫星清晰地听到命令，或者记录每次语音会话的时间以用于能耗审计。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或者选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Satellite started listening**。
5. 选择 **Add target**，然后选择你想要监视的 Assist 卫星。你也可以选择区域、楼层、设备或标签，如[目标](#targets)中所述。
6. 在 **Trigger when** 下，选择 **Each**、**First** 或 **All**，以控制将多个卫星设为目标时触发器的行为方式，如[行为](#behavior-with-multiple-targets)中所述。
7. 在 **For at least** 下，你可以设置卫星必须持续报告聆听状态多长时间，触发器才会触发。将其保持为零即可立即触发。
8. 选择 **Save**。

### UI 中的选项

- **`Trigger when`**（可选）：当以多个 Assist 卫星为目标时，控制触发器何时触发：

  - **Each**（默认）：任何目标卫星开始聆听时都会触发。
  - **First**：仅当组中的第一颗卫星开始聆听时触发。
  - **All**：仅在所有目标卫星都处于聆听状态后才触发。
- **`For at least`**（可选）：卫星必须持续报告聆听状态多长时间，触发器才会触发。默认为零（立即触发）。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。





当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

在 YAML 中，此触发器写作 `assist_satellite.listening`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: assist_satellite.listening
  target:
    entity_id: assist_satellite.living_room
```

</details>

每当 `assist_satellite.living_room` 开始聆听语音命令时，都会触发。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `each`）：当以多个 Assist 卫星为目标时，控制触发器何时触发：

  - `each`：任何目标卫星开始聆听时都会触发。
  - `first`：仅当第一颗卫星开始聆听时触发。
  - `all`：仅在所有目标卫星都处于聆听状态后才触发。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：卫星必须持续报告聆听状态多长时间，触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 assist_satellite 实体。

- **实体**：一个特定的 assist_satellite 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 assist_satellite 实体。
- **区域**：某个房间或区域中的所有 assist_satellite 实体。
- **楼层**：某个楼层上的所有 assist_satellite 实体。
- **标签**：共享某个标签的所有 assist_satellite 实体。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 assist_satellite 实体。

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

## 温馨提示

- 一旦确认唤醒词且卫星进入 **Listening** 状态，此触发器就会触发。它不会等待语音命令被说出或被处理。
- 如果卫星支持流式唤醒词检测，它会从 **Idle** 直接转换到 **Listening**，而无需中间步骤。
- 如果 Home Assistant 重启时卫星已处于 **Listening** 状态，触发器不会再次触发，直到状态先循环回到 **Idle**。
- 请谨慎使用 **For at least** 选项。聆听窗口通常很短（几秒钟），因此过长的时长可能导致触发器在正常情况下永远无法触发。
- 处于 **Unavailable** 或 **Unknown** 状态的卫星在评估多目标行为时会被跳过。

## 自己动手试试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当任何卫星开始聆听时暂停媒体播放以节省能源

当卫星开始聆听时，此自动化会暂停同一区域中处于活动状态的媒体播放器。这有助于防止卫星将扬声器发出的音频误当作语音，从而减少识别失败、不必要的重试以及相关的网络和计算资源消耗。

- **触发器**：Satellite started listening
  - **目标**：客厅中的所有 Assist 卫星（按标签）
- **动作**：暂停媒体
  - **目标**：客厅媒体播放器

<details>
<summary>卫星设备开始聆听时暂停媒体的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Pause media when a satellite starts listening"
  triggers:
    - trigger: assist_satellite.listening
      target:
        label_id: assist_satellites_living_room
  actions:
    - action: media_player.media_pause
      target:
        entity_id: media_player.living_room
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



- [卫星开始处理](/home-assistant/triggers/assist_satellite.processing/)：在一个或多个 Assist 卫星开始处理语音命令后触发。




- [卫星开始响应](/home-assistant/triggers/assist_satellite.responding/)：在一个或多个 Assist 卫星开始播放响应后触发。




- [卫星变为空闲](/home-assistant/triggers/assist_satellite.idle/)：当一个或多个 Assist 卫星在处理完命令后变为空闲时触发。
