---
type: card
title: 日历卡片
sidebar_label: 日历
description: 日历卡片以月视图、日视图和列表视图显示您的日历实体 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /integrations/frontend/
  - title: 主题
  - docs: /dashboards/cards/
  - title: 仪表盘卡片
search: false
---

# 日历卡片

日历卡片以月视图、日视图和列表视图（7 天）显示您的 日历 实体。

<p class='img'>
  <img src='/home-assistant/images/dashboards/calendar_card.png' alt='日历卡片的截图'>
  日历卡片的截图。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

## 将 日历卡片 添加到仪表盘

1. 在屏幕右上角，选择编辑 [mdi:edit] 按钮。
   - 如果这是您第一次编辑仪表盘，将会出现 **编辑仪表盘** 对话框。
     - 通过编辑仪表盘，您将接管此仪表盘的控制权。
     - 这意味着当新的仪表盘元素可用时，它将不再自动更新。
     - 一旦您接管了控制权，就无法让此特定仪表盘恢复自动更新。不过，您可以创建一个新的默认仪表盘。
     - 要继续，请在对话框中选择三个点 [mdi:dots-vertical] 菜单，然后选择 **接管控制**。
2. 在您的仪表盘中[添加卡片并自定义动作和功能](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)。

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

```yaml
type:
  required: true
  description: "`calendar`"
  type: string
title:
  required: false
  description: 卡片的标题。
  type: string
initial_view:
  required: false
  description: "卡片加载到页面上时首先显示的视图。选项有 `dayGridMonth`、`dayGridDay` 和 `listWeek`。请注意，`listWeek` 显示的是接下来的 7 天，而不是一个日历周。"
  type: string
entities:
  required: true
  description: 将在卡片中显示的日历实体列表。
  type: list
theme:
  required: false
  description: 使用任何已加载的主题来覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
show_add_event:
  required: false
  description: 显示一个用于创建新事件的按钮。您需要至少一个允许您创建事件的日历。
  type: boolean
  default: false
add_event_style:
  required: false
  description: "添加事件按钮在卡片中的布局和位置。选项有 `header`、`below` 和 `on_top`。"
  type: string
  default: below
add_event_size:
  required: false
  description: "添加事件按钮的大小。选项有 `small`、`medium` 和 `large`。请注意，当样式设置为 `header` 时，大小设置将被忽略。"
  type: string
  default: small
```

### 示例

```yaml
type: calendar
entities:
  - calendar.calendar_1
  - calendar.calendar_2
```
