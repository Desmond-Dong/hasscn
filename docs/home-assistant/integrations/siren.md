---
title: Siren
ha_release: 2021.8
ha_domain: siren
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
  - '@raman325'
description: 在 Home Assistant 中设置警报器（siren）设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Siren

**Siren**（警报器）集成 让您可以控制警报器和门铃设备，并围绕它们的开启或关闭构建自动化。

:::note
**构建块集成**

此 siren 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 siren 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 siren 构建块所提供的功能。
:::

## 警报器状态

警报器实体（entity）可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **On**（`on`）：警报器已开启。
- **Off**（`off`）：警报器已关闭。

此外，该实体还可能具有以下状态：

- **Unavailable**（`unavailable`）：实体当前不可用。
- **Unknown**（`unknown`）：状态尚不可知。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 警报器自动化示例

您可以在自动化中使用警报器触发器和条件，以便及时了解情况、照亮路径，或在合适的时机让警报器静音。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：警报器启动时收到手机提醒

如果您在建筑物的其他地方，而警报器开启了，您可能希望立即收到通知。此自动化会在入口警报器启动时立即向您的手机发送消息。

- **触发器**：警报器已开启
  - **目标**：入口警报器
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>警笛启动通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the siren turns on"
  triggers:
    - trigger: siren.turned_on
      target:
        entity_id: siren.entry
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Siren started"
        message: >
          The entry siren just turned on.
```

</details>

</details>

### 自动化：警报器开启 5 分钟后将其关闭

如果您希望警报器在设定时间后停止，可以在关闭它之前检查它是否仍然处于开启状态。此自动化每分钟检查一次，并在露台警报器持续开启 5 分钟后将其关闭。

- **触发器**：时间模式：每分钟
- **条件**：警报器处于开启状态
  - **目标**：露台警报器
  - **至少持续**：00:05:00
- **动作**：关闭警报器

<details>
<summary>5 分钟后关闭警笛的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Turn off the patio siren after 5 minutes"
  triggers:
    - trigger: time_pattern
      minutes: "/1"
  conditions:
    - condition: siren.is_on
      target:
        entity_id: siren.patio
      options:
        for: "00:05:00"
  actions:
    - action: siren.turn_off
      target:
        entity_id: siren.patio
```

</details>

</details>
