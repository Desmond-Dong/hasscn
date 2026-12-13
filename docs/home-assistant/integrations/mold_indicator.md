---
title: Mold Indicator
ha_release: 0.20
ha_domain: mold_indicator
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: helper
ha_category:
  - Calculate a value
  - Temperature & humidity
ha_iot_class: calculated
ha_quality_scale: internal
ha_config_flow: true
ha_platforms:
  - sensor
description: 如何在 Home Assistant 中使用霉菌生长指示集成 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**霉菌指示器**（Mold Indicator）集成 使用两个温度传感器和一个湿度传感器的数据来预测冷表面附近的湿度。湿度超过约 70% 时可能导致霉菌生长，达到 100% 时会产生冷凝。

这些传感器数据可用于，例如，检测空气质量不佳（高湿度），或自动化室内加湿器的运行，以保持室内湿度处于最佳状态。

## 配置

要将 Mold Indicator helper 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mold_indicator)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在屏幕顶部，选择标签页：[![Open **Helpers** in your Home Assistant instance.](https://my.home-assistant.io/badges/helpers.svg)](https://my.home-assistant.io/redirect/helpers/)。
- 在右下角，选择
  [![Open Create helper in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mold_indicator) 按钮。

- 搜索 **Mold Indicator** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

有关这些配置选项的更多信息，请参阅 [YAML 配置](#yaml-configuration)。

- **`Name`**：传感器的名称。
- **`Indoor temperature sensor`**：室内温度传感器的实体 ID。
- **`Indoor humidity sensor`**：室内湿度传感器的实体 ID。
- **`Outdoor temperature sensor`**：室外温度传感器的实体 ID。
- **`Calibration factor`**：需要根据房间内的临界点进行校准。

## YAML 配置

要在您的安装中使用霉菌指示器传感器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: mold_indicator
    indoor_temp_sensor: sensor.temp
    indoor_humidity_sensor: sensor.humidity
    outdoor_temp_sensor: sensor.weather_temperature
    calibration_factor: 2.0
    unique_id: very_unique_id_123
```

```yaml
name:
  description: 传感器的名称。
  required: false
  type: string
indoor_temp_sensor:
  description: 室内温度传感器的实体 ID。
  required: true
  type: string
indoor_humidity_sensor:
  description: 室内湿度传感器的实体 ID。
  required: true
  type: string
outdoor_temp_sensor:
  description: 室外温度传感器的实体 ID。
  required: true
  type: string
calibration_factor:
  description: 需要根据房间内的临界点进行校准。
  required: true
  type: float
unique_id:
  description: 为传感器提供一个唯一 ID。
  required: false
  type: string
```

在本例中，天气预报的温度传感器被用作室外温度。

## 背景

首先，该传感器通过根据室内和室外温度进行估算，来预测给定表面附近的温度。预测温度从室内温度开始，然后要么使其更接近室外温度（如果校准因子为正，表示该表面受室外影响），要么使其远离室外温度（如果校准因子为负，表示该表面与室外温度呈负相关）。

在此基础上，传感器根据露点计算给定表面附近的相对湿度。

## 校准

霉菌指示器传感器集成需要进行校准，以便根据室外和室内温度估算临界点处的温度。首先找到房间中最冷的表面（临界点），通常位于窗框附近，但这取决于您住宅的保温情况。校准时，您需要测量该临界点处的温度，同时记录霉菌指示器所使用的室内和室外温度传感器的数值。请确保室内外温差足够大，以获得最佳的校准结果。

根据测得的三个温度（摄氏度或华氏度），即可得出配置文件中的 calibration_factor：

```text
calibration_factor = (temp_indoor - temp_outdoor) / (temp_criticalpoint - temp_outdoor)
```
