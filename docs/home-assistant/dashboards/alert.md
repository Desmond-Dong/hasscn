---
type: card
title: 警报卡片
sidebar_label: 警报
description: 警报卡片突出显示需要关注的实体，可选用颜色和脉冲背景。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /dashboards/tile/
  - title: 磁贴卡片
  - docs: /dashboards/badges/#alert-badge
  - title: 警报徽章
  - docs: /dashboards/cards/
  - title: 仪表盘卡片
search: false
---

# 警报卡片

警报卡片突出显示需要关注的实体，例如门未关、漏水或警报被触发。它看起来像一张[磁贴卡片](/home-assistant/dashboards/tile/)，带有彩色背景，并且可以脉冲闪烁以吸引注意。在名称下方，它会显示状态、上次更改时间以及实体所在的区域，除非你隐藏了状态。默认情况下，点击卡片会打开更多信息对话框。此卡片支持[动作](/home-assistant/dashboards/actions/)。

该卡片支持警报控制面板、二进制传感器、卷帘和锁实体。只有当实体处于警报状态时，才会显示其颜色和脉冲效果：

- 警报控制面板：已触发（triggered）
- 二进制传感器：开（on）
- 卷帘：打开（open）
- 锁：卡住（jammed）、未上锁（unlocked）或打开（open）

其余时间，卡片会使用你设置的平静颜色（如果设置了），并且不会脉冲闪烁。若要在没有需要关注的事项时隐藏卡片，可以基于实体状态添加[可见性条件](/home-assistant/dashboards/cards/#showing-or-hiding-a-card-or-badge-conditionally)。

<p class='img'>
  <img src='/home-assistant/images/dashboards/alert_card.png' alt='警报卡片截图'>
  红色、橙色、琥珀色和无颜色的警报卡片。
</p>

## 将 警报卡片 添加到仪表盘

1. 在屏幕右上角，选择编辑 [mdi:edit] 按钮。
   - 如果这是您第一次编辑仪表盘，将会出现 **编辑仪表盘** 对话框。
     - 通过编辑仪表盘，您将接管此仪表盘的控制权。
     - 这意味着当新的仪表盘元素可用时，它将不再自动更新。
     - 一旦您接管了控制权，就无法让此特定仪表盘恢复自动更新。不过，您可以创建一个新的默认仪表盘。
     - 要继续，请在对话框中选择三个点 [mdi:dots-vertical] 菜单，然后选择 **接管控制**。
2. 在您的仪表盘中[添加卡片并自定义动作和功能](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)。

## 卡片设置

- **`Entity`**：要显示的实体。仅支持警报控制面板、二进制传感器、卷帘和锁实体。
- **`Alert`**：实体不处于警报状态时的平静颜色、处于警报状态时的警报颜色（默认为状态颜色），以及警报期间背景是否脉冲闪烁。颜色接受[颜色标记](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。未设置颜色时，背景不着色，图标为灰色。当系统设置中开启了减弱动态效果时，脉冲背景将保持色调不变。
- **`Content`**：名称、图标和布局，以及是否隐藏状态。这些选项与[磁贴卡片](/home-assistant/dashboards/tile/)上的工作方式相同。
- **`Interactions`**：选择卡片时要执行的动作。参见[卡片动作](/home-assistant/dashboards/actions/)。

## YAML 配置

当你使用 YAML 模式或更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

```yaml
type:
  required: true
  description: "`alert`"
  type: string
entity:
  required: true
  description: 警报控制面板、二进制传感器、卷帘或锁的实体 ID。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。参见[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
icon:
  required: false
  description: 覆盖实体图标。
  type: string
clear_color:
  required: false
  description: 实体不处于警报状态时图标和背景的颜色。接受 `state`、[颜色标记](/home-assistant/dashboards/tile/#available-colors)或十六进制颜色代码。设置为 `none` 表示无颜色。
  type: string
  default: none
alert_color:
  required: false
  description: 实体处于警报状态时图标和背景的颜色。接受与 `clear_color` 相同的值。
  type: string
  default: state
pulse:
  required: false
  description: 实体处于警报状态时为彩色背景添加动画效果。
  type: boolean
  default: false
vertical:
  required: false
  description: 将图标显示在名称和状态上方。
  type: boolean
  default: false
hide_state:
  required: false
  description: 隐藏实体状态。
  type: boolean
  default: false
tap_action:
  required: false
  description: 点击卡片时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#tap-action)。默认情况下，将显示更多信息对话框。
  type: map
hold_action:
  required: false
  description: 长按卡片时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的动作。参见[动作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
```

## 示例

使用默认颜色的漏水红色警报：

```yaml
type: alert
entity: binary_sensor.kitchen_leak
```

前门的脉冲警报，门关闭时为绿色：

```yaml
type: alert
entity: binary_sensor.front_door
clear_color: green
alert_color: deep-orange
pulse: true
```

仅在前门打开时显示的脉冲警报：

```yaml
type: alert
entity: binary_sensor.front_door
alert_color: deep-orange
pulse: true
visibility:
  - condition: state
    entity: binary_sensor.front_door
    state: "on"
```

警报的垂直警报卡片，带有自定义名称：

```yaml
type: alert
entity: alarm_control_panel.home
name: Alarm
vertical: true
```
