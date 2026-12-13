---
title: Garage door
ha_release: 2026.4
ha_domain: garage_door
ha_integration_type: system
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 此集成为车库门提供自动化触发器和条件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Garage door

**车库门（Garage door）**集成 为设备类别为 `garage_door` 的二进制传感器以及设备类别为 `garage` 的卷帘（cover）提供自动化触发器和条件。

## 支持的实体

**车库门**集成支持以下实体类型：

- 设备类别为 `garage_door` 的二进制传感器。
- 设备类别为 `garage` 的卷帘（cover）。

## 配置

**车库门**集成无需任何配置。

## 支持的功能

**车库门**集成为受支持的车库门实体提供以下自动化构建模块。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 车库门自动化示例

您可以使用这些触发器和条件，在车库门打开时做出反应、在另一个自动化继续之前确认车库门已关闭，或在车库门被遗忘打开时提醒自己。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：天黑后车库门打开时打开车库入口灯

如果您在日落后回家，此自动化会在车库门打开时立即打开车库入口附近的灯。

- **触发器**：车库门已打开
  - **目标**：车库门
- **动作**：打开灯

<details>
<summary>打开车库入口灯的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn on the garage entry light when the garage door opens after dark"
  triggers:
    - trigger: garage_door.opened
      target:
        entity_id: cover.garage_door
  conditions:
    - condition: numeric_state
      entity_id: sun.sun
      attribute: elevation
      below: 0
  actions:
    - action: light.turn_on
      target:
        entity_id: light.garage_entry
```

</details>

</details>

### 自动化：仅在车库门已关闭 10 分钟后才布防车库警报

如果您已单独创建了一个就寝辅助元素，此自动化会等待该辅助元素打开，然后检查车库门是否已保持关闭 10 分钟，之后才布防警报。

- **触发器**：状态已改变
  - **实体**：就寝模式辅助元素
  - **到**：On
- **条件**：车库门已关闭
  - **目标**：车库门
  - **至少持续**：00:10:00
- **动作**：离家模式布防警报

<details>
<summary>车库门保持关闭后布防车库警报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Arm the garage alarm only when the garage door has been closed for 10 minutes"
  triggers:
    - trigger: state
      entity_id: input_boolean.bedtime_mode
      to: "on"
  conditions:
    - condition: garage_door.is_closed
      target:
        entity_id: cover.garage_door
      options:
        for: "00:10:00"
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.garage_alarm
```

</details>

</details>
