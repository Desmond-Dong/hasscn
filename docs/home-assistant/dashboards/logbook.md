---
type: card
title: 活动卡片
sidebar_label: 活动
description: 活动卡片显示特定实体、设备、区域和/或标签的活动。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /integrations/frontend/
  - title: 主题
  - docs: /dashboards/cards/
  - title: 仪表盘卡片
search: false
---

# 活动卡片

活动卡片显示特定实体、设备、区域和/或标签的活动条目。

<p class='img'>
  <img src='/home-assistant/images/dashboards/activity-card.png' alt='活动卡片的截图'>
  活动卡片的截图。
</p>

## 将 活动卡片 添加到仪表盘

1. 在屏幕右上角，选择编辑 [mdi:edit] 按钮。
   - 如果这是您第一次编辑仪表盘，将会出现 **编辑仪表盘** 对话框。
     - 通过编辑仪表盘，您将接管此仪表盘的控制权。
     - 这意味着当新的仪表盘元素可用时，它将不再自动更新。
     - 一旦您接管了控制权，就无法让此特定仪表盘恢复自动更新。不过，您可以创建一个新的默认仪表盘。
     - 要继续，请在对话框中选择三个点 [mdi:dots-vertical] 菜单，然后选择 **接管控制**。
2. 在您的仪表盘中[添加卡片并自定义动作和功能](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)。

## 卡片设置

- **`Target`**：活动条目将显示在卡片中的实体、设备、区域和标签。有关更多信息，请参阅[目标选择器](/home-assistant/docs/blueprint/selectors/#target-selector)。
- **`Title`**：显示在卡片顶部的标题。
- **`Hours to show`**：卡片中将要追踪的过去小时数。
- **`Theme`**：用于此卡片的任意已加载主题的名称。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
- **`State filter`**：将显示的日志条目限制为仅指定的状态。
- **`Name detail`**：每个条目显示多少命名上下文。选择 **自动** 让卡片根据其目标选择适当的级别，或使用 **无**、**实体**、**设备 ▸ 实体** 或 **区域 ▸ 设备 ▸ 实体** 设置固定级别。

## YAML 配置

当您使用 YAML 模式，或只是更喜欢在 UI 的代码编辑器中使用 YAML 时，以下 YAML 选项可用。活动过去曾被称为“logbook”，在 YAML 中仍称为 logbook。

```yaml
type:
  required: true
  description: "`logbook`"
  type: string
target:
  required: true
  description: 用于卡片的目标。
  type: map
title:
  required: false
  description: 卡片的标题。
  type: string
hours_to_show:
  required: false
  description: 要追踪的过去小时数。最小值为 1 小时。数值过大会导致渲染延迟，尤其是当选定的实体有大量状态变化时。
  type: integer
  default: 24
theme:
  required: false
  description: 使用任意已加载的主题覆盖此卡片所用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
state_filter:
  required: false
  description: 将显示的日志条目限制为仅选定的状态。例如，列表 `['on']` 将在目标实体开启时显示条目，但在它们关闭时不显示。
  type: list
name_detail:
  required: false
  description: "每个条目显示多少命名上下文。使用 `auto` 时，卡片从目标推导级别：单个实体不显示名称，同一设备上的实体显示实体名称，同一区域中的实体显示 `设备 ▸ 实体`，跨区域混合则显示 `区域 ▸ 设备 ▸ 实体`。使用 `none`、`entity`、`device` 或 `area` 设置固定级别。"
  type: string
  default: auto
```

### 示例

```yaml
type: logbook
target:
  entity_id:
    - fan.ceiling_fan
    - fan.living_room_fan
    - light.ceiling_lights
hours_to_show: 24
```

```yaml
type: logbook
target:
  area_id: living_room
  device_id:
    - ff22a1889a6149c5ab6327a8236ae704
    - 52c050ca1a744e238ad94d170651f96b
  entity_id:
    - light.hallway
    - light.landing
  label_id:
    - lights
```
