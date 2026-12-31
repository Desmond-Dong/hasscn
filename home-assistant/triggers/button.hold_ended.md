> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 按钮长按结束

当你希望自动化在长按按钮后松开时运行，可以使用此触发器。它适用于具有按钮设备类别的[事件实体（event entity）](/home-assistant/integrations/event/index.md)，例如遥控器或墙壁开关上的按钮，前提是该按钮会同时报告长按的开始和结束。

此触发器与[按钮长按中（Button held）](/home-assistant/triggers/button.held/index.md)触发器配合使用非常有用：按住按钮时开始某项操作，松开按钮时停止。例如，你可以让百叶窗只在你按住遥控器上的按钮时移动。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择要监控的按钮事件实体。你也可以选择区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择 **Button hold ended**。
6. 选择 **Save**。

### 界面中的选项

除目标之外，此触发器没有其他附加选项。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

在 YAML 中，此触发器写作 `button.hold_ended`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: button.hold_ended
  target:
    entity_id: event.bedroom_switch_button
```

</details>

每当 `event.bedroom_switch_button` 的按钮在长按后被释放时，此触发器就会触发。

### YAML 中的选项

除目标之外，此触发器没有其他 YAML 选项。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 button event entity。

- **实体**：一个特定的 button event entity，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 button event entity。
- **区域**：某个房间或区域中的所有 button event entity。
- **楼层**：某个楼层上的所有 button event entity。
- **标签**：共享某个标签的所有 button event entity。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 button event entity。

### 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.entity_id`：被释放的按钮事件实体的实体 ID。
- `trigger.from_state`：报告释放之前实体的状态对象。
- `trigger.to_state`：报告释放时实体的状态对象。
- `trigger.for`：始终为 `None`，因为此触发器没有时长选项。它不会告诉你按钮被按住了多久。
- `trigger.description`：`state of` 后跟实体 ID，例如 `state of event.living_room_remote_open_button`。

例如，在动作中使用 `{{ trigger.to_state.name }}`，可以在通知中包含被释放按钮的名称。

有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#properties-of-all-triggers)。

## 了解更多

- 此触发器适用于具有按钮设备类别（domain 为 `event`）的[事件实体](/home-assistant/integrations/event/index.md)。具有其他设备类别的事件实体会被跳过，即使你直接选择了它们。按钮实体和[按钮辅助元素（input button helper）](/home-assistant/integrations/input_button/index.md)无法报告长按，因此它们不适用于此触发器。
- 此触发器响应 **Long press end**（`long_press_end`）[事件类型](/home-assistant/integrations/event/index.md#event-types)，即按钮在长按后被释放时报告的事件。
- 此触发器仅适用于同时支持 **Long press start** 和 **Long press end** 的按钮事件实体。只支持 **Long press end** 的按钮只会在你释放它时报告长按，而[按钮长按中（Button held）](/home-assistant/triggers/button.held/index.md)触发器已经会对此作出响应。这样，两个触发器就不会为同一事件触发。要查看按钮支持哪些事件类型，可以为它添加一个[事件接收（Event received）](/home-assistant/triggers/event.received/index.md)触发器，然后打开 **Event type** 列表。
- 你仍然可以选择缺少 **Long press start**、**Long press end** 或两者都缺失的按钮事件实体，但它永远不会启动自动化。它接收到的每个事件都会记录为 **Did not trigger** 跟踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md#how-many-traces-are-kept)。
- 变为 **Unavailable** 或 **Unknown** 的状态变化不算作释放。Home Assistant 启动后的第一次释放也会计入，即使实体之前显示为 **Unknown**。如果实体从 **Unavailable** 恢复，该恢复也不算作释放。
- 要响应长按的开始，请使用[按钮长按中（Button held）](/home-assistant/triggers/button.held/index.md)触发器。如果你在 **Button held** 上设置了间隔，当你释放按钮时，其重复会停止。要响应同一按钮的按压，请使用[按钮按下（Button pressed）](/home-assistant/triggers/button.pressed/index.md)触发器。要响应其他事件类型（例如 **Multi-press**），请改用[事件接收（Event received）](/home-assistant/triggers/event.received/index.md)触发器。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：释放遥控器按钮时停止百叶窗

使用此自动化，在你释放遥控器上的按钮时停止百叶窗。与使用[按钮长按中（Button held）](/home-assistant/triggers/button.held/index.md)触发器打开百叶窗的自动化配合使用，百叶窗只会在你按住按钮时移动。

- **触发器**：Button hold ended
  - **目标**：客厅遥控器打开按钮
- **动作**：停止遮罩（cover）
  - **目标**：客厅百叶窗

<details>
<summary>释放按钮时停止百叶窗的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
    alias: "Stop the living room blinds when the remote button is released"
    triggers:
      - trigger: button.hold_ended
        target:
          entity_id: event.living_room_remote_open_button
    actions:
      - action: cover.stop_cover
        target:
          entity_id: cover.living_room_blinds
```

</details>

</details>

### 自动化：释放按钮时关闭花园水阀

使用此自动化，让水只在你按住按钮时从花园水管流出，例如在给浇水壶灌水时。与使用[按钮长按中（Button held）](/home-assistant/triggers/button.held/index.md)触发器打开阀门的自动化配合使用，一旦你释放按钮，水就会停止。为确保在 Home Assistant 未接收到释放信号时（例如按钮电池耗尽）水也会停止，请添加另一个自动化，在阀门打开几分钟后将其关闭。

- **触发器**：Button hold ended
  - **目标**：花园开关按钮
- **动作**：关闭阀门
  - **目标**：花园水管阀门

<details>
<summary>释放按钮时关闭水阀的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
    alias: "Close the garden hose valve when the button is released"
    triggers:
      - trigger: button.hold_ended
        target:
          entity_id: event.garden_switch_button
    actions:
      - action: valve.close_valve
        target:
          entity_id: valve.garden_hose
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

- [按钮长按](/home-assistant/triggers/button.held/index.md)：当一个或多个按钮被长按时触发，并可在按钮保持按住期间按设定的间隔重复触发。

- [按钮按下](/home-assistant/triggers/button.pressed/index.md)：当一个或多个按钮被按下时触发。

- [事件接收](/home-assistant/triggers/event.received/index.md)：当一个或多个事件实体接收到匹配的事件类型时触发。
