---
type: card
title: 分布卡片
sidebar_label: 分布
description: 分布卡片将多个实体的值显示为分段条。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /integrations/frontend/
  - title: 主题
  - docs: /dashboards/cards/
  - title: 仪表盘卡片
  - docs: /dashboards/naming/
  - title: 实体和卡片命名
search: false
---

# 分布卡片

分布卡片将多个实体（entity）的值显示为分段条。每个实体显示为一个彩色分段，并在条形图下方的图例中列出。

使用此卡片可以比较相关实体的当前值，例如来自不同电源或负载的功率传感器。

<p class='img'>
<img src='/home-assistant/images/blog/2026-02/distribution-card.png' alt='分布卡片的截图'>
分布卡片的截图。
</p>

在条形图中选择一个分段会打开该实体的更多信息对话框。您也可以选择图例项来隐藏或显示各个分段。

## 将 分布卡片 添加到仪表盘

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
  description: distribution
  type: string
entities:
  required: true
  description: "实体 ID 或 `entity` 对象的列表，见下文。"
  type: list
title:
  required: false
  description: 卡片标题。
  type: string
expand_legend:
  required: false
  description: 卡片加载时显示所有图例项。默认情况下，较长的图例会折叠，您可以选择**更多**来查看其余项目。
  type: boolean
  default: false
```

### 实体的选项

如果您将实体定义为对象而不是字符串，则可以添加更多自定义和配置：

```yaml
entity:
  required: true
  description: 实体 ID。
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。参见[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
color:
  required: false
  description: 覆盖实体分段和图例标记的颜色。
  type: string
```

### 示例

基本示例：

```yaml
type: distribution
entities:
  - sensor.grid_power
  - sensor.solar_power
  - sensor.home_battery_power
```

使用自定义名称和颜色：

```yaml
type: distribution
title: Power distribution
entities:
  - entity: sensor.grid_power
    name: Grid
    color: blue
  - entity: sensor.solar_power
    name: Solar
    color: "#ff9800"
  - entity: sensor.home_battery_power
    name: Battery
    color: "#4caf50"
```
