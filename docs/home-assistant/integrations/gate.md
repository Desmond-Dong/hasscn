---
title: Gate
ha_release: 2026.4
ha_domain: gate
ha_integration_type: system
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 在 Home Assistant 自动化中使用大门触发器和条件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Gate

**Gate** 集成（大门集成）为 Home Assistant 中的大门提供专用的触发器和条件。它适用于使用 `gate` 设备类别的 `cover` 实体（entity），因此您可以在大门打开或关闭时做出反应，或在运行自动化之前检查大门是否处于打开状态。

## 支持的实体

当使用 `gate` 设备类别时，Gate 集成适用于以下实体类型：

- `cover`，例如能够报告打开或关闭状态的车道大门或庭院大门

## 配置

Gate 集成不需要任何配置。当其他集成提供受支持的大门实体时，它会自动可用。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 大门自动化示例

您可以使用这些触发器和条件来照亮您的道路、确认您的房产安全无虞，并在大门未关时收到提醒。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：天黑后大门打开时打开车道灯

如果您在日落后回家，此自动化会在大门打开时立即打开车道灯。这样既能在需要的地方提供照明，又不会让灯整晚亮着。

- **触发器**：大门已打开
   - **目标**：车道大门
- **动作**：打开灯

<details>
<summary>天黑后大门打开时打开车道灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on driveway lights when the gate opens after dark"
  triggers:
    - trigger: gate.opened
      target:
        entity_id: cover.driveway_gate
  conditions:
    - condition: sun.is_set
  actions:
    - action: light.turn_on
      target:
        entity_id: light.driveway
```

</details>

</details>

### 自动化：就寝时如果大门仍然打开则提醒您

在一天结束时，此自动化会在您准备就寝之前检查大门是否仍然打开。如果是，Home Assistant 会发送提醒，以便您将其关闭。

- **触发器**：时间
- **条件**：大门处于打开状态
  - **目标**：车道大门
  - **条件满足方式**：任意
- **动作**：发送通知消息
  - **目标**：移动应用

<details>
<summary>就寝大门提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Remind me if the gate is still open at bedtime"
  triggers:
    - trigger: time
      at: "22:30:00"
  conditions:
    - condition: gate.is_open
      target:
        entity_id: cover.driveway_gate
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_mobile_app
      data:
        title: "Gate still open"
        message: "The driveway gate is still open. Close it before bed."
```

</details>

</details>

## 已知限制

只有使用 `gate` 设备类别的 `cover` 实体才会出现在这些触发器和条件中。如果您的设备使用其他实体类型或设备类别，则此处无法使用。
