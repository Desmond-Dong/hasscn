> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 阀门已打开

**阀门已打开**（Valve opened）触发器在阀门实体转换为打开状态后触发。阀门实体代表家中的水阀、燃气阀或气阀。

使用它可以在阀门被打开的那一刻做出反应，无论是手动打开、按计划打开、通过自动化打开，还是通过语音命令打开。在自动化中使用此触发器可以记录灌溉活动、在主水阀意外打开时发送通知，或启动计时器以便在设定的时间后自动关闭阀门。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下，选择阀门所在的区域，例如花园或设备间。你也可以选择设备、特定实体或标签，如[目标](#targets)中所述。
5. 从该目标显示的触发器中，选择**阀门已打开**。
6. 在**触发条件**下，选择**每个**、**第一个**或**全部**，以控制针对多个阀门时触发器的行为，如[行为](#behavior-with-multiple-targets)中所述。
7. 在**至少持续**下，设置阀门必须保持打开多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

- **`Trigger when`**（可选）：当针对多个阀门时，控制触发器何时触发：

  - **每个**（默认）：任何一个目标阀门打开时都会触发。
  - **第一个**：仅当组中第一个阀门打开时触发。
  - **全部**：仅在所有目标阀门都打开后触发。
- **`For at least`**：阀门必须保持打开多长时间后触发器才会触发。默认为 0（立即触发）。可用于忽略短暂、意外的打开。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

在 YAML 中，此触发器写作 `valve.opened`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: valve.opened
  target:
    entity_id: valve.garden_irrigation
```

</details>

每当 `valve.garden_irrigation` 转换为**打开**状态时都会触发。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `each`）：当针对多个阀门时，控制触发器何时触发：

  - `each`：任何一个目标阀门打开时都会触发。
  - `first`：仅当组中第一个阀门打开时触发。
  - `all`：仅在所有目标阀门都打开后触发。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：阀门必须保持打开多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:30` 仅在阀门保持打开 30 秒后触发，这有助于忽略短暂或意外的打开。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/index.md)。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 valve 实体。

- **实体**：一个特定的 valve 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 valve 实体。
- **区域**：某个房间或区域中的所有 valve 实体。
- **楼层**：某个楼层上的所有 valve 实体。
- **标签**：共享某个标签的所有 valve 实体。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 valve 实体。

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

- 此触发器在阀门达到**打开**状态时做出反应。它不会对阀门仍在移动过程中的过渡状态**正在打开**做出反应。你可以在[阀门状态](/home-assistant/integrations/valve/index.md#valve-states)中查看可用状态。
- 报告位置（0 到 100%）的阀门，只要其位置大于 0 即被视为打开。
- 使用**至少持续**选项可以避免因短暂或意外的打开而产生误报，例如短暂的网络故障导致阀门重新报告其状态。
- 此触发器适用于 Home Assistant 中的任何阀门实体，包括来自 MQTT、Z-Wave、Zigbee 和 ESPHome 等集成的水阀、燃气阀和气阀。
- 你可以将此触发器与计时器配合使用来节约用水。创建一个自动化，当灌溉或花园阀门打开时启动倒计时，并在设定的时长后自动关闭它。这可以防止因阀门未关闭而导致的过度浇水，这是家庭用水浪费最常见的原因之一。
- 将此触发器与水浸传感器条件结合使用，可以检测可能表明管道破裂或阀门故障的意外打开。立即捕获这些事件可以防止严重的水损失和结构损坏。
- 在自动化中将此触发器与天气集成配合使用，让浇灌植物更智能而不是更费力。如果预报有雨或土壤湿度传感器报告水分充足，条件可以完全阻止打开，这样你的花园只会在真正需要时才被浇水。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：主水阀意外打开时发送通知

一个安全自动化，当你的主水阀在计划灌溉时间之外打开时向你发出警报。这是对意外水流的实用预警。

- **触发器**：阀门已打开
  - **目标**：`valve.main_water_shutoff`
- **条件**：非
  - **条件**：时间（06:00 之后且 08:00 之前）
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>阀门意外打开提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Alert when main water valve opens unexpectedly"
  triggers:
    - trigger: valve.opened
      target:
        entity_id: valve.main_water_shutoff
  conditions:
    - condition: not
      conditions:
        - condition: time
          after: "06:00:00"
          before: "08:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "⚠️ Water valve opened"
        message: "The main water shutoff valve opened outside the scheduled irrigation window."
```

</details>

</details>

### 自动化：节水时限后自动关闭灌溉阀门

一个节水自动化，在灌溉阀门打开的那一刻启动倒计时，并在允许的浇水时间结束后自动关闭它。这可以防止过度浇水，并避免因阀门被意外打开或因未考虑近期降雨的计划而造成的水浪费。

- **触发器**：阀门已打开
  - **目标**：`valve.garden_irrigation`
- **条件**：数值状态（低于 5 mm）
  - **目标**：`sensor.rain_last_24h_mm`（天气或雨量传感器实体）
- **动作**：等待时间流逝（延迟：15 分钟）
- **动作**：关闭阀门
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>灌溉开启后节水自动关闭的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Auto-close irrigation after water-saving limit"
  triggers:
    - trigger: valve.opened
      target:
        entity_id: valve.garden_irrigation
  conditions:
    - condition: numeric_state
      entity_id: sensor.rain_last_24h_mm
      below: 5
  actions:
    - delay: "00:15:00"
    - action: valve.close_valve
      target:
        entity_id: valve.garden_irrigation
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "💧 Irrigation closed"
        message: "Garden valve closed after 15 minutes. Water used wisely!"
```

</details>

</details>

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::

## 相关触发器

探索相关触发器：

- [阀门已关闭](/home-assistant/triggers/valve.closed/index.md)：当一个或多个阀门关闭时触发。
