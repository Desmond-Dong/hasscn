---
title: NOAA Tides
ha_release: 0.75
ha_domain: noaa_tides
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@jdelaney72'
ha_platforms:
  - sensor
description: 将 NOAA 潮汐信息添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**NOAA Tides** 集成 集成使用来自 [NOAA Tides and Currents](https://tidesandcurrents.noaa.gov/api/) 的详细信息，提供美国任何地点的潮汐预测信息。

## 设置

此 集成 集成需要使用 NOAA 站点 ID。请在 [NOAA Tide Predictions](https://tidesandcurrents.noaa.gov/tide_predictions.html) 中搜索以查找地点，并在配置中使用搜索结果中的 ID。或者，您也可以从 URL 中确定站点 ID。例如，以下 URL 中的 `8721164`：`https://tidesandcurrents.noaa.gov/noaatidepredictions.html?id=8721164`

## 配置

要使用此 集成 集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: noaa_tides
    station_id: 8721164
```

```yaml
station_id:
  description: 您想要跟踪的站点 ID，来自 <https://tidesandcurrents.noaa.gov/tide_predictions.html>。
  required: true
  type: string
name:
  description: 用户提供的传感器名称。
  required: false
  default: NOAA Tides.
  type: string
time_zone:
  description: 用户选择的时区。
  required: false
  default: Local Standard Time/Local Daylight Time.
  type: list
  keys:
    gmt:
      description: 格林尼治标准时间。
    lst:
      description: 当地标准时间。即所请求站点所在地的当地时间。
    lst_ldt:
      description: 当地标准时间/当地夏令时间。即所请求站点所在地的当地时间。
unit_system:
  description: 指定单位系统。使用 `metric`（摄氏度、米、厘米/秒）或 `english`（华氏度、英尺、节）单位。
  required: false
  default: 默认根据 Home Assistant 配置使用 `metric` 或 `imperial`。
  type: string
```
