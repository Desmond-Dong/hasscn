---
type: card
title: 温控器卡片
sidebar_label: 温控器
description: 温控器卡片可用于控制您的气候或热水器实体，允许您更改实体的温度和模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /integrations/frontend/
  - title: 主题
  - docs: /dashboards/cards/
  - title: 仪表盘卡片
  - docs: /dashboards/naming/
  - title: 实体和卡片命名
search: false
---

# 温控器卡片

温控器卡片可用于控制您的[气候](/home-assistant/integrations/#climate) 实体（entity）或[热水器](/home-assistant/integrations/#water_heater) 实体（entity），允许您更改 实体（entity）的温度和模式。

<p class='img'>
  <img src='/home-assistant/images/dashboards/thermostat_card.png' alt='温控器卡片截图'>
  温控器卡片截图。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

## 将 温控器卡片 添加到仪表盘

1. 在屏幕右上角，选择编辑 [mdi:edit] 按钮。
   - 如果这是您第一次编辑仪表盘，将会出现 **编辑仪表盘** 对话框。
     - 通过编辑仪表盘，您将接管此仪表盘的控制权。
     - 这意味着当新的仪表盘元素可用时，它将不再自动更新。
     - 一旦您接管了控制权，就无法让此特定仪表盘恢复自动更新。不过，您可以创建一个新的默认仪表盘。
     - 要继续，请在对话框中选择三个点 [mdi:dots-vertical] 菜单，然后选择 **接管控制**。
2. 在您的仪表盘中[添加卡片并自定义动作和功能](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)。

## YAML 配置

当您使用 YAML 模式或只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

```yaml
type:
  required: true
  description: "`thermostat`"
  type: string
entity:
  required: true
  description: "`climate` 或 `water_heater` 域的实体 ID。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: 实体名称。
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
show_current_as_primary:
  required: false
  description: 将当前温度作为主要信息显示，而不是目标温度。目标温度将作为次要信息显示。
  type: boolean
  default: false
features:
  required: false
  description: 用于控制实体的其他小部件。请参阅[可用功能](/home-assistant/dashboards/features)。仅支持与气候或热水器相关的功能。
  type: list
```

### 示例

```yaml
type: thermostat
entity: climate.nest
```
