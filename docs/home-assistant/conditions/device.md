---
title: 设备
condition: device
domain: device_automation
description: 检查设备所提供的某个条件，例如某个灯是否亮着。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related_conditions:
  - state
  - numeric_state
search: false
---

# 设备

**设备**条件会检查 设备 所提供的某项内容。你先选择一个设备，然后选择它提供的某个条件。例如，你可以检查车库门是否打开，或者警报是否已布防。

你可以选择哪些条件，取决于设备及其 集成。例如，灯通常会提供 **客厅灯已打开** 和 **客厅灯已关闭**。传感器可以提供对其数值的检查，而窗帘可以提供 **车库门已打开**。并非所有设备都提供条件。

## 在用户界面中使用此条件

如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。

要在自动化中使用此条件：

1. 转到 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择 **按类型**。在 **通用** 下，选择 **设备**。
   - 你也可以搜索 **设备**。
5. 在 **设备** 下，选择你要检查的设备。
6. 在 **条件** 下，选择你要检查的内容。
   - 某些条件会显示更多选项，例如 **持续时间**、**高于** 或 **低于**。
7. 选择 **保存**。

### UI 中的选项

- **`Device`**（必需）：要检查的设备。
- **`Condition`**（必需）：要在设备上检查的内容。列表会显示此设备提供的条件，例如 **车库门已打开**。
- **`Duration`**（可选）：仅适用于某些条件，例如灯是打开还是关闭。只有当设备至少在这段时间内一直处于该状态时，条件才会通过。
- **`Above`**（可选）：仅适用于某些条件，例如传感器数值。如果数值高于此数字，条件就会通过。
- **`Below`**（可选）：仅适用于某些条件，例如传感器数值。如果数值低于此数字，条件就会通过。

## 在 YAML 中使用此条件

如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 [Automations in YAML](/home-assistant/docs/automation/yaml/)。

在 YAML 中，使用 `condition: device`。设备条件通过内部 ID 而不是名称来引用设备和实体。获取 YAML 最简单的方法是先在编辑器中创建该条件。然后在该条件上，选择 **菜单** [mdi:dots-vertical] > **在 YAML 中编辑**。一个基本示例如下：

<details>
<summary>示例 YAML 配置</summary>

```yaml
condition: |
  condition: device
  device_id: 8a2f5c3e9d1b4f6a7c0e2d4b6f8a1c3e
  entity_id: 4b7d9e1f3a5c7e9b1d3f5a7c9e1b3d5f
  domain: cover
  type: is_open
```

</details>

当车库门打开时，此条件通过。

### YAML 中的选项

在 YAML 中，这些选项的名称不同。**设备** 变为 `device_id`。你选择的 **条件** 会变为 `domain`、`type`，并且对大多数条件还会变为 `entity_id`。某些条件类型接受更多选项，例如 `for`、`above` 或 `below`。这些选项对应 UI 中的额外选项。

- **`condition`**（`string`，必需）：条件类型。对于此条件，请使用 `device`。
- **`device_id`**（`string`，必需）：要检查的设备的 ID。
- **`domain`**（`string`，必需）：提供此条件的集成或实体域，例如 `light`、`cover` 或 `sensor`。
- **`type`**（`string`，必需）：要检查的内容，例如 `is_on`、`is_off` 或 `is_open`。可用的类型取决于域。
- **`entity_id`**（`string`，可选）：要检查的设备实体。编辑器会写入来自实体注册表的 ID。实体 ID（例如 `cover.garage_door`）也可以使用。大多数条件都需要它。

## 须知

- 当你在编辑器中创建该条件时，它会使用内部 ID。如果你重命名设备或更改实体 ID，它仍会继续工作。更改实体 ID 后，请重启 Home Assistant 或重新加载你的自动化，以便该条件获取新的实体 ID。
- 如果你在 YAML 中写入了实体 ID（例如 `cover.garage_door`），那么当该实体 ID 发生变化时，请更新该条件。
- 如果你移除了设备或其实体（例如因为你更换了设备），自动化就会停止工作。在下一次重启或重新加载之后，[![Open **Settings** > **System** > **Repairs** in your Home Assistant instance.](https://my.home-assistant.io/badges/repairs.svg)](https://my.home-assistant.io/redirect/repairs/) 会显示该自动化设置失败。错误为 `Unknown device` 或 `Unknown entity`，并会附带 ID。
- 对于已移除的设备，编辑器会显示 **未知设备的编辑器不可用**。要修复自动化，请删除该条件，然后用新设备重新添加。
- 如果实体不可用或未知，条件不会通过。例如，检查灯是否打开或窗帘是否打开会失败。
- [状态](/home-assistant/conditions/state/) 和 [数值状态](/home-assistant/conditions/numeric_state/) 条件会直接检查实体。在 YAML 中，它们更易于阅读和分享，因为它们使用实体 ID。

## 亲自尝试

准备好测试了吗？前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。

## 更多示例

此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：车库门仍然打开时收到提醒

在 22:00，此自动化会发送通知，但仅当车库门打开时才会发送。

- **触发器**：时间
  - **时间**：22:00:00
- **条件**：设备
  - **设备**：车库门
  - **条件**：车库门已打开
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>车库门提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Garage door reminder"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: device
      device_id: 8a2f5c3e9d1b4f6a7c0e2d4b6f8a1c3e
      entity_id: 4b7d9e1f3a5c7e9b1d3f5a7c9e1b3d5f
      domain: cover
      type: is_open
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The garage door is still open."
```

</details>

</details>

### 自动化：你外出时门被打开，则收到通知

当后门打开时，此自动化会发送通知，但仅当警报已设为离家布防时才会发送。

- **触发器**：状态变化
  - **实体**：后门（`binary_sensor.back_door`）
  - **变为**：打开
- **条件**：设备
  - **设备**：家庭警报
  - **条件**：家庭警报已离家布防
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>关于后门通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Back door opened while away"
  triggers:
    - trigger: state
      entity_id: binary_sensor.back_door
      to: "on"
  conditions:
    - condition: device
      device_id: 2c4e6a8b0d1f3e5c7a9b1d3f5e7c9a0b
      entity_id: 9e1c3a5b7d9f1e3c5a7b9d1f3e5c7a9d
      domain: alarm_control_panel
      type: is_armed_away
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The back door was opened while the alarm is armed away."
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



- [状态](/home-assistant/conditions/state/)：测试实体或其某个属性是否具有特定状态。




- [数值状态](/home-assistant/conditions/numeric_state/)：测试实体状态中的数字，或其某个属性中的数字，是否高于或低于某个限值。
