---
type: card
title: 加湿器卡片
sidebar_label: 加湿器
description: 加湿器卡片可让你控制加湿器实体，允许你更改实体的目标湿度和模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /integrations/frontend/
  - title: 主题
  - docs: /dashboards/cards/
  - title: 仪表盘卡片
  - docs: /dashboards/naming/
  - title: 实体与卡片命名
search: false
---

# 加湿器卡片

加湿器卡片可让你控制和监控加湿器、除湿器以及恒湿设备。

<p class='img'>
  <img src='/home-assistant/images/dashboards/humidifier_card.png' alt='加湿器卡片的截图'>
  加湿器卡片的截图。
</p>

此卡片的所有选项均可通过用户界面进行配置。

## 将 加湿器卡片 添加到仪表盘

1. 在屏幕右上角，选择编辑 [mdi:edit] 按钮。
   - 如果这是您第一次编辑仪表盘，将会出现 **编辑仪表盘** 对话框。
     - 通过编辑仪表盘，您将接管此仪表盘的控制权。
     - 这意味着当新的仪表盘元素可用时，它将不再自动更新。
     - 一旦您接管了控制权，就无法让此特定仪表盘恢复自动更新。不过，您可以创建一个新的默认仪表盘。
     - 要继续，请在对话框中选择三个点 [mdi:dots-vertical] 菜单，然后选择 **接管控制**。
2. 在您的仪表盘中[添加卡片并自定义动作和功能](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)。

## YAML 配置

当你使用 YAML 模式，或只是更倾向于在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

```yaml
type:
  required: true
  description: "`humidifier`"
  type: string
entity:
  required: true
  description: "`humidifier` 域的实体 ID。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体与卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: "[Default name of the entity](/home-assistant/dashboards/naming/#default-name)"
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片所用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
show_current_as_primary:
  required: false
  description: 将当前湿度作为主要信息显示，而不是目标湿度。目标湿度将作为次要信息显示。
  type: boolean
  default: false
features:
  required: false
  description: 用于控制实体的额外小组件。请参阅[可用功能](/home-assistant/dashboards/features)。仅支持与加湿器相关的功能。
  type: list
```

### 示例

```yaml
type: humidifier
entity: humidifier.bedroom
name: Bedroom Humidifier
```
