---
type: card
title: 统计卡片
sidebar_label: 统计
description: 统计卡片允许您显示某个实体的统计值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
related:
  - docs: /integrations/frontend/
  - title: 主题
  - docs: /dashboards/cards/
  - title: 仪表盘卡片
  - docs: /dashboards/naming/
  - title: 实体和卡片命名
search: false
---

# 统计卡片

统计卡片允许您显示某个实体的统计值。

对于支持的传感器，统计数据每 5 分钟收集一次。它会为特定时间段保留传感器数值的 `min`、`max` 和 `mean`，或者为计量实体保留 `sum`。

如果您的传感器不支持统计功能，请查看[此文档](/home-assistant/more-info/statistics/)。

<p class='img'>
<img src='/home-assistant/images/dashboards/statistic.png' alt='温度传感器统计卡片的截图'>
温度传感器统计卡片的截图。
</p>

## 将 统计卡片 添加到仪表盘

1. 在屏幕右上角，选择编辑 [mdi:edit] 按钮。
   - 如果这是您第一次编辑仪表盘，将会出现 **编辑仪表盘** 对话框。
     - 通过编辑仪表盘，您将接管此仪表盘的控制权。
     - 这意味着当新的仪表盘元素可用时，它将不再自动更新。
     - 一旦您接管了控制权，就无法让此特定仪表盘恢复自动更新。不过，您可以创建一个新的默认仪表盘。
     - 要继续，请在对话框中选择三个点 [mdi:dots-vertical] 菜单，然后选择 **接管控制**。
2. 在您的仪表盘中[添加卡片并自定义动作和功能](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)。

此卡片的所有选项都可以通过用户界面进行配置，但如果您想要更多关于时间段的选项，则必须在 `yaml` 中定义它们。

```yaml
type:
  required: true
  description: statistic
  type: string
entity:
  required: true
  description: "具有统计功能的传感器的实体 ID，或外部统计 ID"
  type: string
stat_type:
  required: true
  description: 要渲染的统计类型。`min`、`max`、`mean`、`change`
  type: string
name:
  required: false
  description: 覆盖实体的默认名称。可以是字符串，也可以是名称配置对象。请参阅[实体和卡片命名](/home-assistant/dashboards/naming/)。
  type: [string, map, list]
  default: "[Default name of the entity](/home-assistant/dashboards/naming/#default-name), or the name of the external statistic"
icon:
  required: false
  description: 覆盖图标。
  type: string
unit:
  required: false
  description: 数据的单位。
  type: string
  default: 实体给定的单位。
period:
  required: true
  description: 用于计算的时间段。[见下文](#options-for-period)。
  type: map
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
footer:
  required: false
  description: 要渲染的页脚组件。请参阅[页脚文档](/home-assistant/dashboards/header-footer/)。
  type: map
collection_key:
  required: false
  description: "如果使用 `period: energy_date_selection`，您可以设置一个自定义键，以匹配 `energy-date-selection` 卡片的可选键。这通常不是必需的，但在同一视图中使用多个日期选择卡片时会很有用。请参阅[能源文档](/home-assistant/dashboards/energy/#using-multiple-collections)。"
  type: string
```

## 示例

或者，也可以使用 YAML 配置此卡片：

```yaml
type: statistic
entity: sensor.energy_consumption
period:
  calendar:
    period: month
stat_type: change
```

## 时间段选项

时间段可以通过 4 种不同的方式进行配置：

### 日历

使用相对于当前时间段具有偏移量的固定时间段。

```yaml
period:
  required: true
  description: 要使用的时间段。`day`、`week`、`month`、`year`
  type: string
offset:
  required: false
  description: 当前时间段的偏移量，0 表示当前时间段，-1 表示上一个时间段。
  type: integer
```

例如，上个月能耗的变化：

```yaml
type: statistic
entity: sensor.energy_consumption
period:
  calendar:
    period: month
    offset: -1
stat_type: change
```

### 固定时间段

指定一个固定时间段，开始和结束时间是可选的。

```yaml
start:
  required: false
  description: 时间段的开始
  type: string
end:
  required: false
  description: 时间段的结束
  type: string
```

例如，2022 年的变化：

```yaml
type: statistic
entity: sensor.energy_consumption
period:
  fixed_period:
    start: 2022-01-01
    end: 2022-12-31
stat_type: change
```

例如，所有时间的总变化，不指定开始或结束：

```yaml
type: statistic
entity: sensor.energy_consumption
period:
  fixed_period:
stat_type: change
```

### 滚动窗口

```yaml
duration:
  required: true
  description: 时间段的持续时间
  type: map
offset:
  required: false
  description: 当前时间的偏移量，0 表示当前时间段，-1 表示上一个时间段。
  type: map
```

例如，一个持续 1 小时 10 分钟 5 秒、结束于 2 小时 20 分钟 10 秒之前的时间段：

```yaml
type: statistic
entity: sensor.energy_consumption
period:
  rolling_window:
    duration:
      hours: 1
      minutes: 10
      seconds: 5
    offset:
      hours: -2
      minutes: -20
      seconds: -10
stat_type: change
```

### 动态日期选择

当放置在带有能源日期选择卡片的视图上时，统计卡片可以关联显示日期选择卡片上所选时间段的数据。

来自日期选择器的时间段示例：

```yaml
type: statistic
entity: sensor.energy_consumption
period: energy_date_selection
stat_type: change
```
