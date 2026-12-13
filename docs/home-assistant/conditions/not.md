---
title: Not
condition: not
domain: homeassistant
description: 测试其所有条件是否均不通过。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - and
  - or
search: false
---

# Not

**Not** 条件将一个或多个条件组合在一起，只有当其中所有条件都不通过时才通过。当自动化（automation）在某些情况下不应继续执行时，可以使用它。例如，自动化在门打开时发送通知，但仅在没有人在家时才发送。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 选择 **Blocks**，然后选择 **Not**。
   - 要在 **And** 或 **Or** 条件内部添加 **Not**，请在该条件内部选择 **Add condition**，然后选择 **Blocks** > **Not**。
5. 在 **Not** 条件内部，选择 **Add condition**，并添加不应通过的条件。
   - 你可以添加任何条件，包括其他 **And**、**Or** 和 **Not** 条件。
6. 选择 **Save**。

### 界面中的选项

**Not** 条件本身没有选项。它会检查你在其中添加的条件。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，使用 `condition: not`，并将条件放在 `conditions` 之下。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: not
  conditions:
    - condition: state
      entity_id: person.alex
      state: "home"
    - condition: state
      entity_id: alarm_control_panel.home_alarm
      state: "disarmed"
```

</details>

如果 Alex 不在家且警报未解除，则此条件通过。

还有一种更简短的形式，将条件放在 `not` 之下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  not:
    - condition: state
      entity_id: person.alex
      state: "home"
    - condition: state
      entity_id: alarm_control_panel.home_alarm
      state: "disarmed"
```

</details>

### YAML 中的选项

- **`condition`**（`string`，必需）：The condition type. For this condition, use `not`. In the shorter form, leave out `condition`, and use `not` instead of `conditions`.
- **`conditions`**（`list`，必需）：The conditions that must not pass. If one of them passes, the **Not** condition doesn't pass.

## 了解更多

- 当有多个条件时，**Not** 只有在所有条件都不通过时才通过。如果希望在至少有一个条件不通过时通过，请将这些条件放入 **Not** 条件内的 [**And**](/home-assistant/conditions/and/) 条件中。有关示例，请参阅 [Automation: send a reminder at night when not all doors are locked](/home-assistant/conditions/and/#automation-send-a-reminder-at-night-when-not-all-doors-are-locked)。
- 条件按顺序检查。一旦其中一个条件通过，其余条件将不再检查。
- 如果一个实体（entity）通常只有两种状态（state），例如灯，你通常不需要 **Not**。例如，要检查灯是否关闭，可以使用状态为 **Off** 的 [**State**](/home-assistant/conditions/state/) 条件。区别在于：使用状态为 **On** 的 **Not** 在灯不可用（`unavailable`）或未知（`unknown`）时也会通过。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：门打开且无人在家时发送通知

当前门打开时，此自动化会发送通知，但仅在 Alex 和 Sam 都不在家时才发送。

- **触发器**：状态已更改
  - **实体**：Front door (`binary_sensor.front_door`)
  - **到**：Open
- **条件**：Not
  - **条件**：State
    - **实体**：Alex (`person.alex`)
    - **状态**：Home
  - **条件**：State
    - **实体**：Sam (`person.sam`)
    - **状态**：Home
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)
  - **消息**：无人在家时前门打开了。

<details>
<summary>门通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the door opens and nobody is home"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  conditions:
    - condition: not
      conditions:
        - condition: state
          entity_id: person.alex
          state: "home"
        - condition: state
          entity_id: person.sam
          state: "home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front door opened while nobody is home."
```

</details>

</details>

### 自动化：夜间关闭客厅灯，除非电视正在播放

在 23:00，此自动化会关闭客厅灯，但在电视正在播放时不会关闭。

- **触发器**：时间
  - **在时间**：`23:00`
- **条件**：Not
  - **条件**：State
    - **实体**：Living room TV (`media_player.living_room_tv`)
    - **状态**：Playing
- **动作**：关闭灯
  - **目标**：Living room lights (`light.living_room`)

<details>
<summary>关闭客厅灯光的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off living room lights unless the TV is playing"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: not
      conditions:
        - condition: state
          entity_id: media_player.living_room_tv
          state: "playing"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.living_room
```

</details>

</details>

## 仍然遇到问题？

要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/)。有关常见问题及其解决方法，请参阅[自动化故障排除](/home-assistant/docs/automation/troubleshooting/)。

如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 [Discord](https://discord.gg/home-assistant) 进行实时聊天，在[社区论坛](https://community.home-assistant.io)上发帖并附上你正在使用的条件以及你期望的结果，或者在[我们的 subreddit /r/homeassistant](https://reddit.com/r/homeassistant)上分享。

:::tip
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。
:::







## 相关条件

探索相关条件：



- [与](/home-assistant/conditions/and/)：测试其所有条件是否都通过。




- [Or（或）](/home-assistant/conditions/or/)：测试其条件中是否至少有一个通过。
