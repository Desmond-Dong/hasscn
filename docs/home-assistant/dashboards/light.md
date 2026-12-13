---
type: card
title: 灯光卡片
sidebar_label: 灯光
description: 灯光卡片允许您更改灯光的亮度。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /dashboards/actions/
  - title: 卡片操作
  - docs: /integrations/frontend/
  - title: 主题
  - docs: /dashboards/cards/
  - title: 仪表盘卡片
  - docs: /dashboards/naming/
  - title: 实体和卡片命名
search: false
---

# 灯光卡片

灯光卡片允许您更改灯光的亮度。

<p class='img'>
<img src='/home-assistant/images/dashboards/light_card.png' alt='灯光卡片的截图'>
灯光卡片的截图。
</p>

此卡片的所有选项都可以通过用户界面进行配置。

## 将 灯光卡片 添加到仪表盘

1. 在屏幕右上角，选择编辑 [mdi:edit] 按钮。
   - 如果这是您第一次编辑仪表盘，将会出现 **编辑仪表盘** 对话框。
     - 通过编辑仪表盘，您将接管此仪表盘的控制权。
     - 这意味着当新的仪表盘元素可用时，它将不再自动更新。
     - 一旦您接管了控制权，就无法让此特定仪表盘恢复自动更新。不过，您可以创建一个新的默认仪表盘。
     - 要继续，请在对话框中选择三个点 [mdi:dots-vertical] 菜单，然后选择 **接管控制**。
2. 在您的仪表盘中[添加卡片并自定义动作和功能](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)。

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

```yaml
type:
  required: true
  description: "`light`"
  type: string
entity:
  required: true
  description: "`light` 域的实体 ID。"
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。参见[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: 实体名称
icon:
  required: false
  description: 覆盖图标。
  type: string
  default: 实体域图标
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
hold_action:
  required: false
  description: 长按卡片时执行的操作。参见[操作文档](/home-assistant/dashboards/actions/#hold-action)。
  type: map
double_tap_action:
  required: false
  description: 双击卡片时执行的操作。参见[操作文档](/home-assistant/dashboards/actions/#double-tap-action)。
  type: map
```

### 示例

基本示例：

```yaml
type: light
entity: light.bedroom
```

覆盖名称的示例：

```yaml
type: light
entity: light.bedroom
name: Kids Bedroom
```

```yaml
type: light
entity: light.office
name: My Office
```

<p class='img'>
<img src='/home-assistant/images/dashboards/light_complex_card.png' alt='灯光卡片的截图'>
灯光卡片名称的截图。
</p>
