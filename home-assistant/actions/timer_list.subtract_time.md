> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 减少时间

使用此动作来缩短倒计时。暂停的计时器保持暂停状态，除非调整操作使其完成。

## 从用户界面使用此动作

如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。

前提条件：必须有一个集成提供支持此动作的[计时器列表实体](/home-assistant/integrations/timer_list/index.md)。

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 对于新自动化，在**当**部分添加一个触发器。脚本不需要触发器。
4. 在自动化的**然后执行**部分，或脚本的**序列**部分，选择**添加动作**。
5. 选择要控制的对象。在**按目标**下（参见[目标](#targets)），选择计时器列表。
6. 从该目标显示的动作中，选择**减少时间**。
7. 输入**计时器 ID** 并设置**时长**。
8. 选择**保存**。

### UI 中的选项

- **`Timer ID`**（必需）：目标列表中计时器的 ID。可从 Create timer、Get timers 或计时器触发器获取。
- **`Duration`**（必需）：要减去的时间量。

## 在 YAML 中使用此动作

如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/index.md) 和 [脚本](/home-assistant/docs/script/index.md)。

使用 `timer_list.subtract_time` 作为 `action` 的值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为你的集成提供的列表。将 `REPLACE_WITH_TIMER_ID` 替换为[获取计时器](/home-assistant/actions/timer_list.get_timers/index.md)返回的 ID。

<details>
<summary>示例 YAML 配置</summary>

```yaml
action: |
  action: timer_list.subtract_time
  target:
    entity_id: timer_list.kitchen
  data:
    timer_id: "REPLACE_WITH_TIMER_ID"
    duration: "00:05:00"
```

</details>

### YAML 中的选项

- **`timer_id`**（`string`，必需）：目标列表中计时器的 ID。可从 Create timer、Get timers 或计时器触发器获取。
- **`duration`**（`[string, integer, map]`，必需）：要减去的时间量。关于可接受的格式，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/index.md)。

<a id="targets"></a>
<a id="targets-of-the-action"></a>

## 动作的目标

此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 timer list 运行动作。

- **实体**：一个特定的 timer list，例如 `{{ target_example }}`。
- **设备**：属于某设备的所有 timer list。
- **区域**：某个房间或区域中的所有 timer list。
- **楼层**：某个楼层上的所有 timer list。
- **标签**：共享某个标签的所有 timer list。

你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，你可以排除某个区域中的一个 timer list。

## 了解更多

- 减去全部剩余时间或更多将完成计时器并触发[计时器完成](/home-assistant/triggers/timer_list.timer_finished/index.md)。否则，调整操作会触发[计时器时间改变](/home-assistant/triggers/timer_list.timer_time_changed/index.md)。减去零不会产生任何变化。
- 可用的动作取决于提供计时器列表的集成。
- 计时器 ID 必须存在于每个目标列表中。未知的 ID 会导致错误。已完成或已取消的计时器不会发生变化。

## 亲自试一试

准备好测试了吗？打开 [![Open Settings > Tools > Actions in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_actions.svg)](https://my.home-assistant.io/redirect/tools_actions/)，搜索此动作，填写各字段，然后选择 **执行动作**。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。

## 更多示例

此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。计时器名称必须完全匹配；如果没有匹配的计时器，则跳过该项操作。

### 自动化：在一天结束前缩短工作会话

在 17:45，从名为 Work session 的活动或暂停计时器中减去五分钟。剩余时间不超过五分钟的计时器会立即完成。YAML 会从响应中选择当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：时间，在 17:45
- **动作**：Get timers
  - **目标**：`timer_list.office`
  - **状态**：活动、暂停
- 对于每个返回的名为 `Work session` 的计时器，使用该项的计时器 ID 执行**减少时间**。
  - **时长**：`00:05:00`

<details>
<summary>此自动化的 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Shorten a work session before the end of the day"
  triggers:
    - trigger: time
      at: "17:45:00"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.office
      data:
        status:
          - active
          - paused
      response_variable: timers
    - repeat:
        for_each: >
          {{ timers['timer_list.office']['timers']
             | selectattr('name', 'eq', 'Work session') | list }}
        sequence:
          - action: timer_list.subtract_time
            target:
              entity_id: timer_list.office
            data:
              timer_id: "{{ repeat.item.timer_id }}"
              duration: "00:05:00"
```

</details>

</details>

### 自动化：当窗户关闭时缩短通风

当厨房窗户关闭时，从名为 Ventilation 的活动或暂停计时器中减去两分钟。如果调整操作用尽了计时器的全部剩余时间，计时器将完成。YAML 会从响应中选择当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：厨房窗户从 `on` 变为 `off`
- **动作**：Get timers
  - **目标**：`timer_list.kitchen`
  - **状态**：活动、暂停
- 对于每个返回的名为 `Ventilation` 的计时器，使用该项的计时器 ID 执行**减少时间**。
  - **时长**：`00:02:00`

<details>
<summary>此自动化的 YAML</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Shorten ventilation when a window closes"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_window
      from: "on"
      to: "off"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.kitchen
      data:
        status:
          - active
          - paused
      response_variable: timers
    - repeat:
        for_each: >
          {{ timers['timer_list.kitchen']['timers']
             | selectattr('name', 'eq', 'Ventilation') | list }}
        sequence:
          - action: timer_list.subtract_time
            target:
              entity_id: timer_list.kitchen
            data:
              timer_id: "{{ repeat.item.timer_id }}"
              duration: "00:02:00"
```

</details>

</details>

## 仍然卡住了？

要单独测试动作，可在自动化编辑器中使用 **Run action** 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发布你正在调用的动作以及你期望发生的结果，或在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant) 上分享。

:::tip
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。
:::
