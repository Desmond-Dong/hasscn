> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 计时器已取消

使用此触发器在计时器未完成即被取消时作出响应。该计时器仍作为已归档项目保留。

## 在用户界面中使用此触发器

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。

前提条件：必须有一个集成提供[计时器列表实体（entity）](/home-assistant/integrations/timer_list/index.md)。

<!-- textlint-disable terminology -->

1. 进入 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标](#targets)），选择要监视的计时器列表。
5. 从该目标显示的触发器中，选择 **Timer cancelled**。
6. 选择 **Save**。

<!-- textlint-enable terminology -->

### 界面中的选项

除目标之外，此触发器没有其他附加选项。

## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#trigger-properties)。

使用 `timer_list.timer_cancelled` 作为 `trigger` 值。将 `target` 设置为要监控的计时器列表实体、设备、区域、楼层或标签。

<details>
<summary>示例 YAML 配置</summary>

```yaml
trigger: |
  trigger: timer_list.timer_cancelled
  target:
    entity_id: timer_list.kitchen
```

</details>

将 `timer_list.kitchen` 替换为你的集成提供的列表。

### YAML 中的选项

除目标之外，此触发器没有其他 YAML 选项。

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 timer list。

- **实体**：一个特定的 timer list，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 timer list。
- **区域**：某个房间或区域中的所有 timer list。
- **楼层**：某个楼层上的所有 timer list。
- **标签**：共享某个标签的所有 timer list。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 timer list。

### 触发器变量

当触发器触发时，它会提供：

- `trigger.entity_id`：计时器列表的实体 ID。
- `trigger.timer`：发生变化的项目的完整[计时器详情](/home-assistant/integrations/timer_list/index.md#timer-details)。

有关所有触发器共享的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/index.md#properties-of-all-triggers)。

## 了解更多

- 取消计时器不会触发[计时器完成](/home-assistant/triggers/timer_list.timer_finished/index.md)。移除计时器是单独的操作，不会触发此触发器。
- 该触发器会对目标列表中的每个匹配计时器作出响应。它没有计时器 ID 或名称过滤器。请使用带有 `trigger.timer.timer_id` 或 `trigger.timer.name` 的模板条件，将自动化限制为单个计时器。
- 实体的 `unavailable` 或 `unknown` 状态变化不会触发此项目触发器。

## 自己动手试试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请[打开其跟踪](/home-assistant/docs/automation/testing/index.md#viewing-the-traces-of-an-automation)。

对于此触发器，请在所选列表上执行相应的计时器操作。仅更改列表的状态不会产生计时器事件。

<!-- textlint-disable terminology -->

## 更多示例

此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。

### 自动化：厨房计时器被取消时发送通知

为每个匹配的计时器事件向你的通知实体发送消息。将 `notify.my_device` 替换为你的通知实体。

- **触发器**：Timer cancelled
  - **目标**：厨房计时器（`timer_list.kitchen`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>此自动化的 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when a kitchen timer is canceled"
  triggers:
    - trigger: timer_list.timer_cancelled
      target:
        entity_id: timer_list.kitchen
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "{{ trigger.timer.name or trigger.timer.timer_id }} is canceled."
```

</details>

</details>

### 自动化：关闭工作时段指示灯

当名为 Work session 的计时器被取消时，关闭桌面指示灯。这需要一个用作指示灯的灯实体。

- **触发器**：Timer cancelled
  - **目标**：办公室计时器（`timer_list.office`）
- **条件**：模板，计时器名称等于 `Work session`
- **动作**：关闭灯
  - **目标**：桌面指示灯（`light.desk_indicator`）

<details>
<summary>此自动化的 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off a work-session indicator"
  triggers:
    - trigger: timer_list.timer_cancelled
      target:
        entity_id: timer_list.office
  conditions:
    - "{{ trigger.timer.name == 'Work session' }}"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.desk_indicator
```

</details>

</details>

<!-- textlint-enable terminology -->

## 仍然没有解决？

要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 **未触发** 的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖，说明你正在使用的触发器以及期望发生的情况，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。
:::
