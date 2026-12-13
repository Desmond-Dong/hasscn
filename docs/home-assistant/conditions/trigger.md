---
title: 由触发器触发
condition: trigger
domain: homeassistant
description: 测试是否由特定触发器启动了自动化。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - template
search: false
---

# 由触发器触发

**由触发器触发**（Triggered by）条件会检查是哪个触发器启动了自动化。当一个自动化有多个触发器，并且需要根据触发器执行不同操作时，可以使用它。例如，一个自动化可以在日落时关闭百叶窗，在日出时打开它们。

你通常会在动作之间的**选择**（Choose）或**如果-则**（If-then）块中使用此条件，使其中一部分动作只在某个触发器下运行。你也可以在**并且如果**（And if）部分中使用它。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 前往 [![Open **设置** > **自动化与场景** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 确保自动化中包含你想要检查的触发器。
4. 在**并且如果**部分中，选择**添加条件**。
   - 要在动作之间使用此条件，请改为将其添加到**选择**或**如果-则**块的条件中。
5. 在搜索框中搜索并选择**由触发器触发**。
6. 在**触发器**下，选择自动化中的一个或多个触发器。
   - 触发器会连同其编号和描述一起列出。
7. 选择**保存**。

### UI 中的选项

- **`Trigger`**（必需）：要检查的触发器。如果所选触发器之一启动了自动化，则条件通过。如果所选触发器还没有 ID，Home Assistant 会为它们分配一个 ID。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，使用 `condition: trigger`，并通过[触发器 ID](/home-assistant/docs/automation/trigger/#trigger-id) 来引用触发器。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: trigger
  id: sunset
```

</details>

当 ID 为 `sunset` 的触发器启动自动化时，此条件通过。

### YAML 中的选项

YAML 中的选项与 UI 中相同。

- **`condition`**（`string`，必需）：条件类型。对于此条件，使用 `trigger`。
- **`id`**（`[string, integer, list]`，必需）：触发器的 ID，或 ID 列表。如果这些触发器之一启动了自动化，则条件通过。没有 ID 的触发器会使用其在触发器列表中的位置作为 ID，从 `0` 开始。

以下示例在两个触发器之一启动自动化时通过：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: trigger
  id:
    - front_door_opened
    - back_door_opened
```

</details>

## 了解更多

- 当你在编辑器中选择触发器时，Home Assistant 会为你创建并管理它们的触发器 ID。当不再有**由触发器触发**条件使用这些 ID 时，它会删除自己创建的 ID。如果你在模板或动作数据中使用 `trigger.id`，请改为在 YAML 中自行设置 ID。
- 如果编辑器显示**缺少触发器**，则该条件引用的 ID 已不再属于任何触发器。这可能是由于你删除了触发器，或在 YAML 中更改了其 ID。要清除该引用，请取消勾选缺失触发器的复选框。
- 如果编辑器警告多个触发器共享相同的 ID，请选择**修复**。
  - Home Assistant 会为这些触发器各自分配独立的 ID，并更新**由触发器触发**条件。
  - 没有被任何**由触发器触发**条件使用的重复 ID 会被移除。即使模板或动作数据使用了它们，也会被移除。
  - 使用 `trigger.id` 的模板和动作数据不会被更新，因此请自行检查它们。
- 没有 ID 的触发器会使用其位置作为 ID。在 YAML 中，你可以将该 ID 写成数字或文本。例如，`0` 和 `"0"` 都指向第一个触发器。
  - 位置从 `0` 开始，但编辑器从 1 开始为触发器编号。例如，编辑器中的触发器 1 在 YAML 中的 ID 为 `0`。
- 当你选择**运行动作**，或使用**触发自动化**动作启动自动化时，没有任何触发器启动它。**运行动作**总是会跳过**并且如果**中的条件，而**触发自动化**动作默认也会跳过它们。在这两种情况下，动作都会运行。
  - **选择**或**如果-则**块中的**由触发器触发**条件仍会被检查。它不会通过，因此该部分的动作不会运行。
  - 如果你在**触发自动化**动作中关闭**跳过条件**，**并且如果**中的**由触发器触发**条件也不会通过。自动化将停止。
  - 要使用触发器测试自动化，请参阅[使用模拟触发器测试自动化](/home-assistant/docs/automation/testing/#using-a-simulated-trigger-to-test-an-automation)。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：日落时关闭百叶窗，日出时打开

此自动化有两个触发器。一个**选择**块使用**由触发器触发**在日落时关闭百叶窗，在日出时打开它们。

- **触发器**：
  - 日落
  - 日出
- **动作**：选择
  - **选项 1**：
    - **条件**：由触发器触发
      - **触发器**：日落触发器
    - **动作**：关闭窗帘（cover）
      - **目标**：客厅百叶窗（`cover.living_room_blinds`）
  - **选项 2**：
    - **条件**：由触发器触发
      - **触发器**：日出触发器
    - **动作**：打开窗帘（cover）
      - **目标**：客厅百叶窗（`cover.living_room_blinds`）

<details>
<summary>跟随太阳的窗帘的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Blinds follow the sun"
  triggers:
    - trigger: sun.sunset
      id: sunset
    - trigger: sun.sunrise
      id: sunrise
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: sunset
          sequence:
            - action: cover.close_cover
              target:
                entity_id: cover.living_room_blinds
        - conditions:
            - condition: trigger
              id: sunrise
          sequence:
            - action: cover.open_cover
              target:
                entity_id: cover.living_room_blinds
```

</details>

</details>

### 自动化：仅在后门时接收通知

当前门或后门打开时，此自动化会打开走廊灯。只有当后门打开时，它才会发送通知。

- **触发器**：
  - 状态改变
    - **实体**：前门（`binary_sensor.front_door`）
    - **到**：打开
  - 状态改变
    - **实体**：后门（`binary_sensor.back_door`）
    - **到**：打开
- **动作**：打开灯
  - **目标**：走廊灯（`light.hallway`）
- **动作**：如果-则
  - **如果**：由触发器触发
    - **触发器**：后门触发器
  - **则**：发送通知消息
    - **目标**：My Device（`notify.my_device`）

<details>
<summary>仅针对后门的通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Hallway light and back door notification"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
      id: front_door_opened
    - trigger: state
      entity_id: binary_sensor.back_door
      to: "on"
      id: back_door_opened
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
    - if:
        - condition: trigger
          id: back_door_opened
      then:
        - action: notify.send_message
          target:
            entity_id: notify.my_device
          data:
            message: "The back door was opened."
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



- [模板](/home-assistant/conditions/template/)：测试模板是否渲染为 true。
