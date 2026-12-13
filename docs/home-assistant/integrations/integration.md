---
title: Integral
ha_release: 0.87
ha_domain: integration
ha_integration_type: helper
ha_category:
  - Calculate a value
  - Meters & monitoring
ha_iot_class: Local Push
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@dgomes'
ha_platforms:
  - sensor
description: 将 Integration 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

此集成提供由源传感器提供的数值的[黎曼和](https://en.wikipedia.org/wiki/Riemann_sum)。黎曼和是用有限和来近似**积分**的方法。

每当源发生变化时，积分传感器就会更新，也可以选择基于预定义的时间间隔进行更新。采样频率较高的源传感器能提供更精确的结果。

:::note
积分传感器的数值在 Home Assistant 重启后会保留。
:::

## 配置

要将 Integral helper 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=integration)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在屏幕顶部，选择标签页：[![Open **Helpers** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/)。
- 在右下角，选择
  [![Open Create helper in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=integration) 按钮。

- 搜索 **Integral** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Name`**：传感器应使用的名称。之后可以再次更改。
- **`Input sensor`**：提供要积分的数值读数的实体。
- **`Integral method`**：要使用的黎曼和方法。
- **`Precision`**：将计算出的积分值四舍五入到最多 N 位小数。
- **`Metric prefix`**：用于前缀积分结果的公制单位。
- **`Integration time`**：用于积分的时间 SI 单位。
- **`Max sub-interval`**：如果源在此持续时间内未发生变化，则应用基于时间的积分。这意味着至少每隔 `max sub-interval`，积分就会更新一次。如果不想要基于时间的更新，请输入 `0`。
- **`Device class`**：为所创建的传感器应用的可选设备类别提示。如果提供了此项，且积分传感器的单位与状态类别兼容，则会应用所提供的类别。

## YAML 配置

或者，也可以通过 YAML 手动配置和设置此集成。要在你的安装中启用 Integration 传感器，请将以下内容添加到你的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: integration
    source: sensor.current_power
```

```yaml
source:
  description: 提供数值读数的传感器的实体 ID。
  required: true
  type: string
name:
  description: 在前端使用的名称。
  required: false
  default: source entity ID integral
  type: string
unique_id:
   description: 唯一标识积分传感器的 ID。将其设置为唯一值，以便通过 UI 进行自定义。
   required: false
   type: string
round:
  description: 将计算出的积分值四舍五入到最多 N 位小数。
  required: false
  default: 3
  type: integer
unit_prefix:
  description: "用于前缀积分结果的公制单位。可用单位为 `k`、`M`、`G` 和 `T`。"
  required: false
  default: None
  type: string
unit_time:
  description: "用于积分的时间 SI 单位。可用单位为 `s`、`min`、`h` 和 `d`。"
  required: false
  default: h
  type: string
method:
  description: "要使用的黎曼和方法。可用方法为 `trapezoidal`、`left` 和 `right`。"
  required: false
  type: string
  default: trapezoidal
max_sub_interval:
  description: "如果源在此持续时间内未发生变化，则应用基于时间的积分。这意味着至少每隔 `max sub-interval`，积分就会更新一次。如果不想要基于时间的更新，请输入 0。"
  required: false
  type: time
  default: 0
device_class:
  description: "为所创建的传感器应用的可选设备类别提示。如果提供了此项，且积分传感器的单位与状态类别兼容，则会应用所提供的类别。"
  required: false
  default: None
  type: string
```

`source` 的单位与 `unit_prefix` 和 `unit_time` 一起用于生成积分结果的单位。例如，单位为 `W` 的源，使用前缀 `k` 和时间 `h`，结果为 `kWh`。请注意，`unit_prefix` 和 `unit_time` _也_ 与黎曼和的计算相关。

对于某些设备类别，积分传感器可以自动确定其自身的设备类别。例如，具有 `power` 设备类别的源会自动将 `energy` 设备类别应用于积分传感器。然而，在很多情况下这是不可能的。例如，`volume_flow_rate` 传感器的积分可能是 `water` 或 `gas`，因此无法自动确定。要设置设备类别，请为积分传感器指定 `device_class` 提示。如果单位与状态类别兼容，Home Assistant 将应用该提示。

## 数据更新

积分传感器在 Home Assistant 重启后会保留其累积值。重启后，它会从上次中断的地方继续，一旦源传感器开始提供新的读数，就会从恢复的值继续积分。

## 积分方法

黎曼和是用有限和来近似积分的方法，因此本质上是不精确的。尽管如此，根据所使用的方法，数值的精确程度会有所不同。

积分方法定义了在源传感器发生变化时如何计算其下方的面积。无论使用哪种方法，如果源更新得越频繁，积分就会越精确。配置项 `max_sub_interval` 可用于在源传感器保持恒定时触发积分。

### 梯形法

`trapezoidal` 方法遵循[梯形法则](https://en.wikipedia.org/wiki/Trapezoidal_rule)。**如果**源更新频繁，此方法是当前已实现方法中最精确的，因为它能更好地拟合源本身的曲线。

### 左矩形法

`left` 方法遵循[左矩形法则](https://en.wikipedia.org/wiki/Riemann_sum#Left_rule)。该方法会**低估**源本身的值，但对于估计长时间保持非常稳定且变化非常迅速的矩形函数（例如，电阻性负载的功率函数可以瞬间跳到给定值并保持该值数小时）非常精确。如果你的源会长时间保持其状态，则此方法比 `trapezoidal` 更可取。

### 右矩形法

`right` 方法遵循[右矩形法则](https://en.wikipedia.org/wiki/Riemann_sum#Right_rule)。该方法与左矩形法类似，但会**高估**源本身的值。同样，它只适用于矩形函数。

## 能量

积分传感器在能源计费场景中非常有用，因为能源通常以 kWh 计费，而许多传感器以 W（瓦特）提供功率。

如果你有一个以瓦特为单位提供功率读数的传感器（使用 `W` 作为 `unit_of_measurement`，`device_class` 为 `power`），那么你可以使用 `integration` 传感器来跟踪消耗了多少能量。以下面的手动 YAML 配置为例：

```yaml
sensor:
  - platform: integration
    source: sensor.current_power
    name: energy_consumed
    unit_prefix: k
    round: 2
    max_sub_interval:
      minutes: 5
```

此配置将为你提供 `sensor.energy_consumed`，它将以 `kWh` 为单位显示你的能量，`device_class` 为 `energy`。
