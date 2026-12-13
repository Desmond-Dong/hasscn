---
title: Window
ha_release: 2026.4
ha_domain: window
ha_integration_type: system
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 在 Home Assistant 自动化中使用窗户触发器和条件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Window

**窗户（Window）**集成为 Home Assistant 中的窗户提供了专用的触发器和条件。它适用于使用 `window` 设备类别的二进制传感器和卷帘（cover），因此您可以在窗户打开或关闭时做出反应，或者在运行动作（automation）之前检查窗户是否处于打开状态。

:::note
**构建块集成**

此 window 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 window 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 window 构建块所提供的功能。
:::

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 窗户自动化示例

您可以使用这些触发器和条件来保护您的家、避免浪费能源，并及时获得提醒。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：日落后窗户打开时发送提醒

如果厨房的窗户在天黑后打开，您可能希望收到一个快速提醒，以便在睡觉前检查一切是否正常。

- **触发器**：窗户打开
  - **目标**：厨房窗户传感器
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>傍晚窗户提醒的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the kitchen window opens after sunset"
  triggers:
    - trigger: window.opened
      target:
        entity_id: binary_sensor.kitchen_window
      options:
        behavior: each
        for: "00:00:00"
  conditions:
    - condition: sun.is_set
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Kitchen window opened"
        message: "The kitchen window was opened after sunset."
```

</details>

</details>

### 自动化：卧室窗户关闭后重新开启供暖

如果您打开卧室窗户通风，可以等到窗户再次关闭后再重新开启供暖。

- **触发器**：窗户关闭
  - **目标**：卧室窗户传感器
- **动作**：设置恒温器 HVAC 模式
  - **目标**：卧室恒温器
  - **HVAC 模式**：制热

<details>
<summary>窗户关闭后恢复供暖的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Resume bedroom heating when the window closes"
  triggers:
    - trigger: window.closed
      target:
        entity_id: binary_sensor.bedroom_window
      options:
        behavior: each
        for: "00:02:00"
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.bedroom
      data:
        hvac_mode: heat
```

</details>

</details>
