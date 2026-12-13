---
title: Air quality
ha_release: 0.85
ha_domain: air_quality
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 通过 Home Assistant 的空气质量（Air quality）集成监测空气污染物，并接收来自燃气、烟雾和一氧化碳传感器的警报。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Air quality

**空气质量（Air quality）**集成 将您家中的所有空气质量和检测传感器汇集在一起。它为颗粒物（PM2.5、PM10）、二氧化碳（CO2）、一氧化碳（CO）、挥发性有机化合物（VOCs）、臭氧、二氧化氮（NO2）、氡气以及燃气或烟雾探测器等污染物提供了专用的触发器和条件。

您无需编写复杂的模板触发器来监控传感器数值，而是可以直接使用开箱即用的专用触发器，它们能够理解污染物阈值、单位转换以及多传感器行为。将它们与条件搭配使用，即可构建能够智能响应您周围空气的自动化。

:::note
**构建块集成**

此 air quality 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 air quality 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 air quality 构建块所提供的功能。
:::

## 空气质量自动化示例

这个集成的真正强大之处在于将触发器和条件组合成自动化，让您无需费心思考就能保持家中空气健康。以下是一些帮助您入门的示例。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：夜间为闷热的卧室通风

睡觉时，关闭的卧室中二氧化碳会不断积聚。当您察觉空气浑浊时，浓度早已远超 1,000 ppm。此自动化会在二氧化碳超过该水平时打开卧室通风风扇。

- **触发器**：二氧化碳浓度越过阈值（高于 1,000 ppm）
- **动作**：打开风扇
  - **目标**：卧室通风风扇

<details>
<summary>夜间卧室通风的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Ventilate bedroom when CO2 is high"
  triggers:
    - trigger: air_quality.co2_crossed_threshold
      target:
        entity_id: sensor.bedroom_co2
      options:
        threshold:
          type: above
          value:
            number: 1000
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom_ventilation
```

</details>

</details>

### 自动化：检测到一氧化碳时发送紧急警报

一氧化碳无色无味，您完全依赖传感器来发现它的存在。此自动化会在家中任何一氧化碳传感器检测到一氧化碳的那一刻发送紧急通知，无论白天还是夜晚。

- **触发器**：检测到一氧化碳
  - **目标**：所有 CO 传感器（按标签）
  - **触发时机**：每个
- **动作**：发送通知
  - **标题**：`Carbon monoxide detected`
  - **消息**：`A carbon monoxide sensor has triggered. Open windows, leave the house, and call emergency services if needed.`

<details>
<summary>一氧化碳警报的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Carbon monoxide alert"
  triggers:
    - trigger: air_quality.co_detected
      target:
        label_id: co_sensors
      options:
        behavior: each
  actions:
    - action: notify.notify
      data:
        title: "Carbon monoxide detected"
        message: >
          A carbon monoxide sensor has triggered.
          Open windows, leave the house, and call
          emergency services if needed.
```

</details>

</details>

### 自动化：山火季节运行空气净化器

当山火烟雾使室外 PM2.5 超过安全水平时，您最不该做的就是打开窗户。此自动化会在 PM2.5 超过 25 μg/m³ 时启动空气净化器。

- **触发器**：PM2.5 浓度越过阈值（高于 25 μg/m³）
- **动作**：打开风扇
  - **目标**：客厅净化器风扇

<details>
<summary>山火触发空气净化器的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Air purifier on high PM2.5"
  triggers:
    - trigger: air_quality.pm25_crossed_threshold
      target:
        entity_id: sensor.outdoor_pm25
      options:
        threshold:
          type: above
          value:
            number: 25
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.living_room_purifier
```

</details>

</details>

### 自动化：仅在室外空气清洁时才打开窗户

在引入新鲜空气之前，先确认室外污染确实较低。此自动化会在您按下仪表盘按钮打开客厅窗帘时运行，但前提是 PM2.5 低于安全限值。

- **触发器**：状态改变
  - **实体**：打开窗户辅助元素
- **条件**：PM2.5 数值
  - **目标**：室外 pm25 传感器
  - **阈值类型**：低于 `15`
  - **条件通过条件**：任意
- **动作**：打开窗帘
  - **目标**：客厅区域

<details>
<summary>污染受限窗帘的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Open covers only if air is clean"
  triggers:
    - trigger: state
      entity_id: input_button.open_windows
  conditions:
    - condition: air_quality.is_pm25_value
      target:
        entity_id: sensor.outdoor_pm25
      options:
        threshold:
          type: below
          value:
            number: 15
        behavior: any
  actions:
    - action: cover.open_cover
      target:
        area_id: living_room
```

</details>

</details>

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
