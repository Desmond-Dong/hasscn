---
title: Button
ha_release: 2021.12
ha_domain: button
related:
  - docs: /docs/configuration/customizing-entities/
  - title: 自定义设备
  - docs: /dashboards/
  - title: 仪表盘
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 关于如何在 Home Assistant 中设置按钮（button）的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Button

按钮（button）实体 的工作方式类似于物理按压按钮：你按下它以触发某个操作，例如重启路由器或识别设备。它可以比作瞬时开关、按压按钮或其他形式的无状态开关。

与开关（switch）不同，按钮没有 `on` 或 `off` 状态。相反，它会记住上次被按下的时间，因此你可以查看它上次被使用的时间，并在 自动化 中对每次按下做出反应。

:::note
**构建块集成**

此 button 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 button 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 button 构建块所提供的功能。
:::

## 按钮状态

按钮的 状态 是一个时间戳，显示按钮上次从 Home Assistant 界面或通过动作被按下的时间。Home Assistant 以 UTC 格式存储该时间戳，例如 `2026-01-01T12:00:00.123456+00:00`。Home Assistant 界面会以你本地的日期和时间格式显示它。

此外，该实体还可能具有以下状态。每一项显示界面标签，其后是存储的状态：

- **不可用**（`unavailable`）：该实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

你可以在自动化中使用按钮实体，以便在按钮被按下时做出反应，或者从 Home Assistant 模拟按下按钮，就像按下设备本身的物理按钮一样。

[按钮被按住](/home-assistant/triggers/button.held/) 和 [按钮按住结束](/home-assistant/triggers/button.hold_ended/) 触发器仅适用于具有按钮设备类别的[事件实体](/home-assistant/integrations/event/)，不适用于按钮实体。

[按钮正被按住](/home-assistant/conditions/button.is_being_held/) 条件同样仅适用于具有按钮设备类别的事件实体。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 设备类别

设备类别告诉 Home Assistant 按钮的功能，例如重启设备。Home Assistant 使用设备类别来选择图标和默认名称。

提供该按钮的集成会设置设备类别。当你使用[模板辅助元素](/home-assistant/integrations/template/)自行创建按钮时，由你选择设备类别。

### 自动化和模板中的设备类别

- 自动化：设备类别不会改变按钮在自动化中的工作方式。
- 模板：设备类别是实体的 `device_class` 属性。请使用存储的值，例如 `restart`。例如，你可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

没有设备类别的按钮是通用按钮，显示 [mdi:button-pointer]。

每一项显示你在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储的设备类别。

- [mdi:crosshairs-question] **识别**（`identify`）：该按钮用于识别设备。
- [mdi:restart] **重启**（`restart`）：该按钮重启设备。
- [mdi:package-up] **更新**（`update`）：该按钮更新设备的软件。

## 按钮自动化示例

以下示例展示了如何在自动化中使用按钮实体。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：按钮被按下时发送通知

使用按钮触发器，在按下按钮实体（例如重置或维护按钮）时做出反应。

- **触发器**：按钮被按下
  - **目标**：空气净化器滤网重置按钮
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

<details>
<summary>按钮按下通知的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Notify when the filter reset button is pressed"
    triggers:
      - trigger: button.pressed
        target:
          entity_id: button.air_purifier_reset_filter
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "The air purifier filter reset button was pressed."
```

</details>

</details>

### 自动化：通过按钮动作重启设备

当某个集成提供了你希望在自动化中运行的重启或更新按钮时，可以使用按钮动作。

- **触发器**：状态改变
  - **实体**：互联网连接传感器
  - **到**：Off
  - **至少持续**：`00:10:00`
- **动作**：按下按钮
  - **目标**：路由器重启按钮

<details>
<summary>通过按钮动作重启设备的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  - alias: "Restart the router when the internet has been down"
    triggers:
      - trigger: state
        entity_id: binary_sensor.internet_connection
        to: "off"
        for: "00:10:00"
    actions:
      - action: button.press
        target:
          entity_id: button.router_restart
```

</details>

</details>
