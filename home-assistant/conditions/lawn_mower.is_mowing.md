> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# 割草机正在割草

当一台或多台目标割草机正在主动割草时，**割草机正在割草** 条件通过。
当你希望自动化只在割草机在院子里作业期间继续执行时使用它，例如在延迟启动洒水器之前，或因下雨而让割草机返回之前。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open 设置 > 自动化与场景 in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分中，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **割草机正在割草**。
5. 选择你想要检查的内容。在 **按目标** 下（参见 [目标](#targets)），选择你的割草机所在的区域。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过如果** 下（参见 [多目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **持续至少** 下，设置割草机必须在割草状态下保持多长时间后条件才通过。将其保留为零则仅检查当前状态。
8. 选择 **保存**。

### 界面中的选项

- **`Condition passes if`**：当指定多台割草机为目标时，控制结果如何合并。选择 **任意** 表示只要至少有一台目标割草机正在割草即通过，选择 **全部** 表示只有当所有目标割草机都在割草时才通过。
- **`For at least`**：割草机必须在割草状态下保持多长时间后条件才通过。将其保留为零则仅检查当前状态。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/index.md)。

在 YAML 中，将此条件特有的设置放在 `options` 下。如果条件使用了 `target`，请保留它，而 `alias` 和 `enabled` 等通用设置则放在顶层，与 `condition` 并列。

在 YAML 中，将此条件称为 `lawn_mower.is_mowing`。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: lawn_mower.is_mowing
  target:
    entity_id: lawn_mower.backyard
```

</details>

当 `lawn_mower.backyard` 当前正在割草时，此条件通过。

### YAML 中的选项

- **`behavior`**（`string`，可选，默认 `any`）：当指定多台割草机为目标时，控制结果如何合并。 接受 `all` 或 `any`。
- **`for`**（`[string, integer, map]`，可选，默认 `00:00:00`）：割草机必须在割草状态下保持多长时间后条件 通过。接受像 `00:02:00` 这样的时长表示两分钟。有关所有可接受格式的列表，请参阅 [自动化与脚本中的时长](/home-assistant/docs/automation/durations/index.md)。

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的对象。您可以将条件指向单个 实体、设备、区域、楼层或标签，Home Assistant 将评估该目标背后的每个匹配的 lawn_mower 实体。

- **实体**：一个特定的 lawn_mower 实体，例如 `{{ target_example }}`。
- **设备**：属于某个设备的每个 lawn_mower 实体。
- **区域**：某个房间或区域中的每个 lawn_mower 实体。
- **楼层**：某个楼层上的每个 lawn_mower 实体。
- **标签**：共享某个标签的每个 lawn_mower 实体。

您还可以在一个条件中选择不同的目标类型。例如，您可以在同一条件中添加一个特定实体和一个区域作为目标，以便同时检查两者。

要了解 Home Assistant 为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/index.md)。

要排除其中某些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/index.md#excluding-targets)。例如，您可以排除某个区域中的一个 lawn_mower 实体。

### 多个目标时的行为

当你的目标包含多个实体（或选择了一个包含多个实体的区域、楼层或标签）时，**条件通过方式**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个目标实体匹配，条件即通过。例如，如果你检查三个烟雾传感器，而其中只有一个检测到烟雾，条件仍然通过。这对于"房子里任何地方有烟雾吗？"之类的问题很有用。
- **全部**：只有当所有目标实体都匹配时，条件才通过。例如，如果你检查同样的三个烟雾传感器，只有当三个传感器都报告正常时，条件才会通过。这对于"现在整个房子都安全了吗？"之类的检查很有用，这样当仍有一个房间存在读数时，你的自动化就不会发出解除警报的信号。

## 须知

- 处于 `unavailable` 或 `unknown` 状态的 Lawn mowers 会被跳过。使用 **Any** 时，只要其他目标 lawn mowers 中至少有一个匹配，条件即通过。使用 **All** 时，需要其他所有目标 lawn mowers 都匹配，条件才通过。如果所有目标 lawn mowers 都处于 `unavailable` 或 `unknown` 状态，则 **All** 通过，**Any** 失败。

- 如果你想确保割草作业确实正在进行后再让条件通过，请使用 **持续至少**。

## 亲自尝试

准备好测试了吗？前往 [![Open Settings > Automations & scenes in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：开始下雨时让割草机返回充电座

如果割草机作业期间开始下雨，在将其送回充电座之前，先确认它确实正在割草。

- **触发器**：状态变化：雨量传感器开启
- **条件**：割草机正在割草
  - **目标**：后院割草机
- **动作**：让割草机返回充电座

<details>
<summary>下雨时让割草机返回充电座的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Dock the mower when it starts raining"
  triggers:
    - trigger: state
      entity_id: binary_sensor.rain_detected
      to: "on"
  conditions:
    - condition: lawn_mower.is_mowing
      target:
        entity_id: lawn_mower.backyard
  actions:
    - action: lawn_mower.dock
      target:
        entity_id: lawn_mower.backyard
```

</details>

</details>

### 自动化：客人进入院子前暂停割草机

如果客人即将抵达后院，只在割草机当时确实正在割草时才暂停它。

- **触发器**：状态变化：大门打开
- **条件**：割草机正在割草
  - **目标**：后院割草机
  - **持续至少**：00:02:00
- **动作**：暂停割草机

<details>
<summary>为客人暂停割草机的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Pause the mower when the gate opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.back_gate
      to: "on"
  conditions:
    - condition: lawn_mower.is_mowing
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:02:00"
  actions:
    - action: lawn_mower.pause
      target:
        entity_id: lawn_mower.backyard
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/index.md)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/index.md)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::
