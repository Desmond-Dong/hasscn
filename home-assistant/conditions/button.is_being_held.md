> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 按钮正被按住

**按钮正被按住**条件在按钮被按住时通过。它会检查具有按钮设备类别的事件实体（[event entities](/home-assistant/integrations/event/index.md)），例如遥控器或墙壁开关上的按钮。用它来检查在其他事情发生时某个按钮是否被按住。例如，你可以为按钮赋予第二个功能，使其仅在你按住另一个按钮时运行。

从按钮报告**长按开始**（`long_press_start`）事件的那一刻起，直到它报告任何其他事件（例如**长按结束**（`long_press_end`）或集成特有的事件类型）为止，按钮都算作被按住。按住状态也会在开始 30 秒后结束，即使按钮仍被按住。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用**按钮正被按住**：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**若同时满足（And if）**&#x90E8;分，选择**添加条件**。
4. 选择你要检查的内容。在**按目标**下（参见[目标](#targets)），选择你要检查的按钮事件实体。你也可以选择设备、区域、楼层或标签。
5. 从为该目标显示的条件中，选择**按钮正被按住**。
6. 在**条件通过条件（Condition passes if）**&#x4E0B;（参见[多个目标时的行为](#behavior-with-multiple-targets)），选择**任一**或**全部**，以控制选中多个按钮时检查的行为方式。
7. 在**至少持续**下，设置条件通过前按钮必须已按住的时长。该时长必须小于 30 秒。将其保留为零，即可在按钮被按住时立即通过。
8. 选择**保存**。

### 界面中的选项

- **`Condition passes if`**：当选中多个按钮时，控制结果如何合并。选择 **任一** 会在至少一个目标按钮被按住时通过，选择 **全部** 则仅当所有目标按钮都被按住时才通过。默认值为 **任一**。
- **`For at least`**：条件通过前按钮必须已按住的时长。计时从按钮最近一次 **长按开始** 开始计算，而不是从你按下按钮时算起。必须小于 30 秒。默认值为零（立即通过）。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件称为 `button.is_being_held`。基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: button.is_being_held
  target:
    entity_id: event.hallway_switch_button_1
```

</details>

当走廊开关的按钮 1 被按住时，此条件通过。

若仅希望在按钮已被按住一段时间后才通过，请在 `options` 下添加 `for`：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: button.is_being_held
  target:
    entity_id: event.hallway_switch_button_1
  options:
    for: "00:00:02"
```

</details>

当按钮 1 已被按住至少 2 秒时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当选中多个按钮时，控制结果如何合并。接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：条件通过前按钮必须已按住的时长。计时从按钮最近一次 `long_press_start` 开始计算，而不是从你按下按钮时算起。必须小于 30 秒。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/index.md)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 button event entity。

- **实体**：一个特定的 button event entity，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 button event entity。
- **区域**：某个房间或区域中的每个 button event entity。
- **楼层**：某个楼层上的每个 button event entity。
- **标签**：共享某个标签的每个 button event entity。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 button event entity。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 此条件仅检查具有按钮设备类别的事件实体。按钮实体（域为 `button`）和[按钮辅助元素](/home-assistant/integrations/input_button/index.md)无法被按住，因此会被跳过。具有其他设备类别的事件实体也会被跳过，即使你直接选中它们也是如此。

- 按钮必须同时支持**长按开始**和**长按结束**两种[事件类型](/home-assistant/integrations/event/index.md#event-types)。仅在释放时才报告按住状态的按钮，或使用自身事件类型表示按住状态的按钮，始终会被跳过，即使你仍可将它们选为目标。要查看按钮支持哪些事件类型，请为其添加[收到事件](/home-assistant/triggers/event.received/index.md)触发器，并打开**事件类型**列表。

- 处于 `unavailable` 或 `unknown` 状态的 Buttons 会被跳过。使用 **Any** 时，只要其他目标 buttons 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 buttons 都匹配，条件才通过。如果所有目标 buttons 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 因上述其他原因被跳过的实体的计数方式相同：如果所有目标实体都被跳过，**全部**通过，**任一**失败。

- 此条件依赖按钮在释放时进行报告。如果 Home Assistant 错过了释放，例如在你按住按钮期间重启了，条件会持续通过，直到按钮报告下一个事件，最长 30 秒。

- 在 Home Assistant 重启后，或某个被按住的按钮曾为 `unavailable` 后，**至少持续**和 30 秒限制会从 Home Assistant 重启或按钮恢复的时间开始计算，而不是从按住的开始时间算起。

- 要在按钮被按住时启动自动化，请使用[按钮被按住](/home-assistant/triggers/button.held/index.md)触发器。要对短按做出反应，请使用[按钮被按下](/home-assistant/triggers/button.pressed/index.md)触发器。

## 亲自尝试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：在按住另一个按钮时赋予按钮第二个功能

使用此自动化可为墙壁开关的按钮赋予第二个功能。按下走廊开关的按钮 2 会打开走廊灯。如果在按住按钮 1 的同时按下它，则会打开一层的所有灯。按住按钮 1 直到开关报告长按，然后按下按钮 2。这需要按钮 1 同时报告**长按开始**和**长按结束**，并且需要一个在按住一个按钮时能报告另一个按钮按下的开关。

- **触发器**：按钮被按下
  - **目标**：走廊开关按钮 2（`event.hallway_switch_button_2`）
- **动作**：如果-那么
  - **如果**：按钮正被按住
    - **目标**：走廊开关按钮 1（`event.hallway_switch_button_1`）
  - **那么**：打开灯
    - **目标**：一层
  - **否则**：打开灯
    - **目标**：走廊灯（`light.hallway`）

<details>
<summary>第二个按钮功能的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Hallway switch button 2, with a second function while button 1 is held"
  triggers:
    - trigger: button.pressed
      target:
        entity_id: event.hallway_switch_button_2
  actions:
    - if:
        - condition: button.is_being_held
          target:
            entity_id: event.hallway_switch_button_1
      then:
        - action: light.turn_on
          target:
            floor_id: ground_floor
      else:
        - action: light.turn_on
          target:
            entity_id: light.hallway
```

</details>

</details>

### 自动化：同时按住两个按钮时关闭灯光

使用此自动化，在同时按住走廊开关的两个按钮时关闭一层的所有灯。只按住一个按钮不会做任何事。任一按钮被按住时触发器都会触发，而条件仅在两个按钮都被按住时才通过。这需要按钮同时报告**长按开始**和**长按结束**，并且需要一个能分别报告每个按钮的开关。

每个按钮都有各自的条件。如果你改为对两个按钮使用单个条件并将**条件通过条件**设为**全部**，被跳过的按钮会被排除在检查之外。例如，如果按钮 2 为 `unavailable`，或尚未报告任何事件，那么仅按住按钮 1 也会关闭灯光。

- **触发器**：按钮被按住
  - **目标**：走廊开关按钮 1（`event.hallway_switch_button_1`）和走廊开关按钮 2（`event.hallway_switch_button_2`）
- **条件**：按钮正被按住
  - **目标**：走廊开关按钮 1
- **条件**：按钮正被按住
  - **目标**：走廊开关按钮 2
- **动作**：关闭灯
  - **目标**：一层

<details>
<summary>按住两个按钮关闭灯光的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off the ground floor lights when both hallway switch buttons are held"
  triggers:
    - trigger: button.held
      target:
        entity_id:
          - event.hallway_switch_button_1
          - event.hallway_switch_button_2
  conditions:
    - condition: button.is_being_held
      target:
        entity_id: event.hallway_switch_button_1
    - condition: button.is_being_held
      target:
        entity_id: event.hallway_switch_button_2
  actions:
    - action: light.turn_off
      target:
        floor_id: ground_floor
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::
