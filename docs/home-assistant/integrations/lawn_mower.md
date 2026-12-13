---
title: Lawn mower
ha_release: 2023.9
ha_domain: lawn_mower
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 在 Home Assistant 中设置和使用割草机的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Lawn mower

**割草机**（Lawn mower）集成 让您可以将兼容的机器人割草机接入 Home Assistant。
使用它可以监控您的割草机是正在割草、已暂停、空闲、正在返回充电座、已停靠还是报告错误，并围绕这些状态构建自动化。

:::note
**构建块集成**

此 lawn mower 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 lawn mower 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 lawn mower 构建块所提供的功能。
:::

## 割草机状态

割草机实体（entity）可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **正在割草**（`mowing`）：割草机当前正在割草。
- **已停靠**（`docked`）：割草机位于其充电座中。
- **已暂停**（`paused`）：割草机之前处于活动状态，现在已暂停。
- **空闲**（`idle`）：割草机已停止，但既未停靠也未暂停。
- **正在返回**（`returning`）：割草机正在返回充电座。
- **错误**（`error`）：割草机处于错误状态，需要协助。
- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 割草机自动化示例

您可以使用割草机触发器（trigger）和条件（condition）在割草开始、暂停或结束时做出反应。
您还可以将它们与天气、时间和通知相结合，让您的庭院日常维护更加简单。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：割草完成后发送通知

当割草机返回充电座时，发送一条消息，这样您无需查看应用即可知道工作已完成。

- **触发器**：割草机已返回充电座
  - **目标**：后院割草机
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<details>
<summary>割草完成时通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Notify when the mower is done"
  triggers:
    - trigger: lawn_mower.returned_to_dock
      target:
        entity_id: lawn_mower.backyard
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The backyard mower is back at the dock."
```

</details>

</details>

### 自动化：开始下雨时让割草机返回充电座

如果割草机工作时开始下雨，您可以提前结束运行并让它返回充电座。

- **触发器**：状态已改变：雨量传感器已开启
- **条件**：割草机正在割草
  - **目标**：后院割草机
- **动作**：让割草机返回充电座

<details>
<summary>下雨时让割草机回充的 YAML 示例</summary>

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
