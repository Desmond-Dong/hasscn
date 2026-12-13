---
title: Fan
ha_release: 0.27
ha_domain: fan
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 在 Home Assistant 中设置风扇设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Fan

**风扇**（Fan）集成 允许您控制和监测风扇设备。

:::note
**构建块集成**

此 fan 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 fan 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 fan 构建块所提供的功能。
:::

## 风扇状态

风扇实体（entity）可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化（automation），请使用存储的状态。

- **开启**（`on`）：风扇已打开。
- **关闭**（`off`）：风扇已关闭。

此外，该实体还可能具有以下状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 支持的功能

**风扇**集成为风扇实体提供了以下常见功能：

- 打开和关闭风扇。
- 以百分比设置风速。
- 设置预设模式。
- 打开或关闭摆动。
- 更改旋转方向。
- 按档位增加或降低风速。

并非每个风扇都支持所有操作。特定风扇可用的操作取决于该设备所暴露的功能。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 风扇自动化示例

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：就寝时打开卧室风扇

在您通常就寝的时间自动打开卧室风扇。

```yaml
automation:
  - alias: "Turn on bedroom fan at bedtime"
    triggers:
      - trigger: time
        at: "22:00:00"
    actions:
      - action: fan.turn_on
        target:
          entity_id: fan.bedroom
```

### 自动化：浴室风扇未关闭时通知

如果浴室风扇已运行一段时间，在房间无人后发送提醒以将其关闭。

```yaml
automation:
  - alias: "Bathroom fan reminder"
    triggers:
      - trigger: fan.turned_on
        target:
          entity_id: fan.bathroom
        options:
          behavior: each
          for: "00:20:00"
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "The bathroom fan has been on for 20 minutes."
```
