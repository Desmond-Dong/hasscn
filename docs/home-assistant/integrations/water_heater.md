---
title: Water heater
ha_release: 0.81
ha_domain: water_heater
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 在 Home Assistant 中设置热水器设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Water heater

**热水器**（Water heater）集成 让你可以在 Home Assistant 中监控和控制热水加热器。热水器实体（entity）由支持你设备的集成提供。你可以使用它们来检查热水器是开启还是关闭、调整目标温度、更改运行模式，并围绕这些更改构建自动化。

:::note
**构建块集成**

此 water heater 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 water heater 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 water heater 构建块所提供的功能。
:::

:::warning
降低水温的热水器自动化可能导致军团菌滋生，尤其是在 25°C 至 45°C（77°F 至 113°F）之间。军团菌可引发严重疾病，包括可能致命的军团病。

热水储存温度与水龙头出水温度是不同的。在利用温度控制军团菌时，相关指南通常要求将热水储存在 60°C（140°F）或更高温度。如此高温的水可能导致烫伤。水龙头和淋浴器附近的恒温混合阀通过混合冷热水来降低这种风险。

在配置自动化时，请遵循热水器制造商的说明以及当地公共卫生指南。仅凭温度设置并不能保证控制住军团菌。有关更多信息，请参阅 [CDC 关于控制饮用水系统中军团菌的指南](https://www.cdc.gov/control-legionella/php/toolkit/potable-water-systems-module.html)。
:::

## 热水器状态

热水器实体（entity）的状态是其当前的运行模式。Home Assistant 支持以下运行模式。每一项都显示了你在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果你编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **关闭**（`off`）：热水器已关闭。
- **节能**（`eco`）：节能模式，可节省能源并快速加热。
- **电加热**（`electric`）：仅电加热模式。此模式耗能最多。
- **高性能**（`performance`）：高性能模式。
- **高需求**（`high_demand`）：当热水器容量不足时满足高需求。
- **热泵**（`heat_pump`）：热泵加热最慢，但耗能更少。
- **燃气**（`gas`）：仅燃气模式。

集成也可以报告其他运行模式，例如 `on`。具体状态取决于集成和热水器型号。

此外，该实体还可能具有以下状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚未可知。

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 条件列表

此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅[条件参考](/home-assistant/conditions/)。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 热水器自动化示例

你可以在自动化中使用热水器触发器（trigger）和条件（condition），以便在需要时随时有热水可用，同时在一天中的其余时间仍能节省能源。

:::tip
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 <kbd>Ctrl</kbd>+<kbd>V</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>V</kbd>）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。
:::

### 自动化：当热水器进入节能模式时调低循环泵

当热水器切换到**节能**（Eco）模式时，调低循环泵速度以匹配较低的需求计划。

- **触发器**：热水器运行模式已更改
  - **目标**：设备间热水器
  - **运行模式**：节能（Eco）
- **动作**：打开开关

<details>
<summary>在节能模式下调低循环泵的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Lower recirculation pump in Eco mode"
  triggers:
    - trigger: water_heater.operation_mode_changed
      target:
        entity_id: water_heater.utility_room
      options:
        operation_mode: eco
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.recirculation_pump_low_speed
```

</details>

</details>

### 自动化：仅当目标温度已经较低时才启用离家模式

当所有人都离开家时，仅当目标温度已经低于你正常的白天设置时才启用离家模式。

- **触发器**：状态已更改：Person 更改为 not_home
- **条件**：热水器目标温度
  - **目标**：设备间热水器
  - **阈值类型**：低于（50°C）
- **动作**：设置热水器离家模式

<details>
<summary>从较低设定点启用离家模式的 YAML 示例</summary>

<details>
<summary>示例 YAML 配置</summary>

```yaml
automation: |
  alias: "Enable away mode when the setpoint is already low"
  triggers:
    - trigger: state
      entity_id: person.alex
      to: "not_home"
  conditions:
    - condition: water_heater.is_target_temperature
      target:
        entity_id: water_heater.utility_room
      options:
        threshold:
          type: below
          value:
            number: 50
            unit_of_measurement: "°C"
  actions:
    - action: water_heater.set_away_mode
      target:
        entity_id: water_heater.utility_room
      data:
        away_mode: true
```

</details>

</details>
