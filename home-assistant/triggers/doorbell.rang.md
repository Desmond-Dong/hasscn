> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 门铃响铃

**门铃响铃**（Doorbell rang）触发器会在有人按门铃时作出反应。它适用于具有门铃设备类别的[事件实体（event entity）](/home-assistant/integrations/event/index.md)，例如可视门铃的门铃按钮。

您可以用它在有人到门口时收到通知，或者在有人按门铃时打开前门的灯。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Doorbell rang**。
5. 选择您要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要监控的门铃，或其所在的区域，例如您的走廊或入口。您也可以选择楼层、设备、特定实体或标签。
6. 选择 **Save**。

### 界面中的选项

除目标之外，此触发器没有其他附加选项。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

在 YAML 中，此触发器写作 `doorbell.rang`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: doorbell.rang
  target:
    entity_id: event.front_door_doorbell
```

</details>

每当有人按响 `event.front_door_doorbell` 的门铃时，它都会作出反应。

### YAML 中的选项

除目标之外，此触发器没有其他 YAML 选项。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 doorbell event entity。

- **实体**：一个特定的 doorbell event entity，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 doorbell event entity。
- **区域**：某个房间或区域中的所有 doorbell event entity。
- **楼层**：某个楼层上的所有 doorbell event entity。
- **标签**：共享某个标签的所有 doorbell event entity。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 doorbell event entity。

### 触发器变量

当触发器响应时，`trigger` 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。

以下触发器专用变量可用：

- `trigger.entity_id`：使触发器响应的实体的实体 ID。
- `trigger.from_state`：该实体的上一个状态对象。
- `trigger.to_state`：该实体的新状态对象。
- `trigger.for`：表示触发条件被满足时长的 Timedelta 对象（如适用）。

例如，在动作中使用 `{{ trigger.to_state.name }}`，以便在通知中包含使触发器响应的实体的名称。

`trigger` 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。

## 了解更多

- 如果您选择的是设备、区域、楼层或标签，Home Assistant 只会监控该目标背后的门铃事件实体，并跳过被标记为配置或诊断实体的实体。
- 此触发器只对 **Ring** 事件类型作出反应。同一实体的其他事件类型不会启动自动化。
- 如果您选择了多个门铃，则只要其中任何一个响铃，触发器都会作出反应。
- Home Assistant 启动后的第一次响铃也会被计入，即使门铃之前显示为 **Unknown**。如果门铃从 **Unavailable** 恢复，该恢复不会被计为一次响铃。
- 要对您的集成提供的其他事件类型作出反应，请改用[事件接收（Event received）](/home-assistant/triggers/event.received/index.md)触发器。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：有人按门铃时发送通知

当有人按前门门铃时，在您的手机上收到通知，这样即使您听不到门铃声，也能知道有人来了。

- **触发器**：门铃响铃
  - **目标**：前门门铃
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>门铃通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when someone rings the doorbell"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.front_door_doorbell
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Someone rang the front door doorbell."
```

</details>

</details>

### 自动化：日落后有人按门铃时打开门廊灯

当日落后有人按门铃时，打开门廊灯，这样您就能看清门口是谁。

- **触发器**：门铃响铃
  - **目标**：前门门铃
- **条件**：状态
  - **实体**：Sun
  - **状态**：Below horizon
- **动作**：打开灯
  - **目标**：门廊灯

<details>
<summary>打开门廊灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on the porch light when someone rings after sunset"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.front_door_doorbell
  conditions:
    - condition: state
      entity_id: sun.sun
      state: "below_horizon"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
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

- [事件接收](/home-assistant/triggers/event.received/index.md)：当一个或多个事件实体接收到匹配的事件类型时触发。
