> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 按钮长按

当你想让自动化在按钮被按住时运行，可以使用此触发器。它适用于具有按钮设备类别的[事件实体（event entity）](/home-assistant/integrations/event/index.md)，例如遥控器或墙壁开关上的按钮。这可用于为按钮赋予第二种功能，例如长按时关闭房间里的所有灯。

你还可以让触发器在按钮保持按住期间按设定的间隔再次触发。这可用于在按住按钮时持续改变某个东西，例如调暗灯光或调高音量。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此触发器：

1. 前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择要监控的按钮事件实体。你也可以选择区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择 **Button held**。
6. 可选：要让触发器在按钮保持按住期间再次触发，请选择 **Interval**，并输入重复频率。如果不选择 **Interval**，触发器在每次长按时只触发一次。
7. 选择 **Save**。

### 界面中的选项

- **`Interval`**（可选）：在按钮保持按住期间再次触发的频率。必须大于 0 且小于 30 秒。只有同时报告 **Long press start** 和 **Long press end** 的按钮才会重复。其他按钮在每次长按时只触发一次。重复在 30 秒后停止，即使按钮仍被按住。如果不选择此项，触发器在每次长按时只触发一次。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

在 YAML 中，此触发器写作 `button.held`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: button.held
  target:
    entity_id: event.bedroom_switch_button
```

</details>

每当 `event.bedroom_switch_button` 的按钮被长按时，此触发器触发一次。

要在按钮保持按住期间每半秒触发一次：

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: button.held
  target:
    entity_id: event.living_room_remote_brightness_up
  options:
    interval:
      milliseconds: 500
```

</details>

### YAML 中的选项

- **`interval`**（`[string, integer, map]`，可选）：在按钮保持按住期间再次触发的频率。省略此项则每次长按只触发一次。必须大于 0 且小于 30 秒。只有同时报告 **Long press start** 和 **Long press end** 的按钮才会重复。其他按钮在每次长按时只触发一次。重复在 30 秒后停止，即使按钮仍被按住。接受 `HH:MM:SS` 格式的时长字符串，例如 `"00:00:01.5"`，或时间段映射，例如 `milliseconds: 500`。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/index.md)。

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

- `trigger.entity_id`：被长按的按钮事件实体的实体 ID。
- `trigger.from_state`：报告长按之前实体的状态对象。
- `trigger.to_state`：报告长按时实体的状态对象。在按钮保持按住期间的重复触发使用相同的 `from_state` 和 `to_state`。
- `trigger.repeat_count`：报告长按的那次运行为 `0`，之后按钮保持按住期间的每次重复依次为 `1`、`2` 等。
- `trigger.description`：第一次运行为 `state of` 加上实体 ID，例如 `state of event.living_room_remote_brightness_up`。每次重复则为 `hold of` 加上实体 ID。

此触发器不包含 `trigger.for`。

例如，在条件中使用 `{{ trigger.repeat_count }}`，以便仅在按钮被长按一段时间后才运行动作。

有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#properties-of-all-triggers)。

## 了解更多

- 此触发器适用于具有按钮设备类别（domain `event`）的[事件实体](/home-assistant/integrations/event/index.md)。具有其他设备类别的事件实体会被跳过，即使你直接选择了它们。按钮实体和[按钮辅助元素](/home-assistant/integrations/input_button/index.md)无法报告长按，因此它们不适用于此触发器。
- 此触发器只响应单个[事件类型](/home-assistant/integrations/event/index.md#event-types)，因此以多个事件类型报告的长按不会触发两次。它使用实体支持的以下事件类型中的第一个：
  1. **Long press start**（`long_press_start`），当按钮已被按下一段时间时
  2. **Long press end**（`long_press_end`），当按钮在长按后被释放时，适用于仅在释放时报告长按的按钮
- 你仍然可以选择一个不支持上述任何事件类型的按钮事件实体，但它永远不会启动自动化。它接收的每个事件都会记录一条 **Did not trigger** 跟踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md#how-many-traces-are-kept)。
- 触发器只对同时支持 **Long press start** 和 **Long press end** 的按钮事件实体按间隔再次触发，因为 Home Assistant 需要两者才能知道长按何时结束。对于其他按钮事件实体，触发器在每次长按时只触发一次，即使你设置了间隔。要查看按钮支持哪些事件类型，请为其添加一个 [Event received](/home-assistant/triggers/event.received/index.md) 触发器，并打开 **Event type** 列表。
- 第一次重复发生在触发器首次触发后的一个间隔。以下情况会停止重复：
  - 按钮被释放，或实体接收到任何其他事件。
  - 实体变为不可用或被移除。
  - 实体不再属于该目标，例如，因为你把它的设备移到了另一个区域。
  - 自触发器首次触发以来已过去 30 秒。如果 Home Assistant 错过了按钮的释放，此限制会停止重复。
- 如果你选择了多个按钮，每个被长按的按钮会按各自的间隔重复。
- 每次重复都会启动一次新的自动化运行。如果上一次运行仍在进行，[自动化模式](/home-assistant/docs/automation/modes/index.md)决定如何处理。在默认的 **Single** 模式下，重复会被跳过并记录一条警告。每次重复也会记录自己的跟踪，因此长时间按住可能会替换较早运行的跟踪。详情请参阅[为什么你想要的跟踪缺失](/home-assistant/docs/automation/testing/index.md#why-the-trace-you-want-is-missing)。
- 变为 **Unavailable** 或 **Unknown** 不算作长按。Home Assistant 启动后的第一次长按也会被计入，即使实体之前显示为 **Unknown**。如果实体从 **Unavailable** 恢复，该恢复不算作长按。
- 要响应长按后按钮的释放，请使用 [Button hold ended](/home-assistant/triggers/button.hold_ended/index.md) 触发器。
- 要响应同一按钮的按压，请使用 [Button pressed](/home-assistant/triggers/button.pressed/index.md) 触发器。如果按钮报告 **Press start** 但既不报告 **Single press** 也不报告 **Press end**，那么长按按钮时 **Button pressed** 也会触发。要响应双击或三击，请使用 **Button pressed** 的 **Number of presses** 选项。要响应其他事件类型，请改用 [Event received](/home-assistant/triggers/event.received/index.md) 触发器。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：长按遥控器按钮时调亮灯光

使用此自动化，在你按住遥控器上的按钮期间持续调亮灯光。这需要一个同时报告 **Long press start** 和 **Long press end** 的按钮。

- **Trigger**：Button held
  - **Target**：客厅遥控器亮度上调按钮
  - **Interval**：500 毫秒
- **Action**：打开灯
  - **Target**：客厅灯
  - **Brightness step**：10%

<details>
<summary>按住按钮时调亮灯光的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
    alias: "Brighten the living room light while the remote button is held"
    triggers:
      - trigger: button.held
        target:
          entity_id: event.living_room_remote_brightness_up
        options:
          interval:
            milliseconds: 500
    actions:
      - action: light.turn_on
        target:
          entity_id: light.living_room
        data:
          brightness_step_pct: 10
```

</details>

</details>

### 自动化：长按按钮后关闭所有灯

使用此自动化，在你长按墙壁开关按钮几秒钟后关闭一个楼层上的所有灯，这样短按就不会意外关灯。触发器在长按开始后每秒触发一次，条件只放行第三次重复。这需要一个同时报告 **Long press start** 和 **Long press end** 的按钮。

- **Trigger**：Button held
  - **Target**：走廊开关按钮
  - **Interval**：1 秒
- **Condition**：Template
  - **Value template**：`{{ trigger.repeat_count == 3 }}`
- **Action**：关闭灯
  - **Target**：一楼

<details>
<summary>长按后关闭所有灯光的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
    alias: "Turn off all ground floor lights after holding the hallway button"
    triggers:
      - trigger: button.held
        target:
          entity_id: event.hallway_switch_button
        options:
          interval:
            seconds: 1
    conditions:
      - "{{ trigger.repeat_count == 3 }}"
    actions:
      - action: light.turn_off
        target:
          floor_id: ground_floor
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

- [按钮长按结束](/home-assistant/triggers/button.hold_ended/index.md)：当一个或多个按钮在长按后被释放时触发。

- [按钮按下](/home-assistant/triggers/button.pressed/index.md)：当一个或多个按钮被按下时触发。

- [事件接收](/home-assistant/triggers/event.received/index.md)：当一个或多个事件实体接收到匹配的事件类型时触发。
