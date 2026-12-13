---
title: U.S. Geological Survey Earthquake Hazards (USGS)
ha_release: 0.84
ha_domain: usgs_earthquakes_feed
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: service
ha_category:
  - Public warnings
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@exxamalte'
ha_platforms:
  - geo_location
description: 将美国地质调查局地震灾害计划（U.S. Geological Survey Earthquake Hazards Program）数据源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**美国地质调查局地震灾害计划（U.S. Geological Survey Earthquake Hazards，USGS）**集成可让您集成由[美国地质调查局](https://earthquake.usgs.gov/)提供的 GeoJSON 数据源，其中包含地震等地震事件的信息。它会从数据源中获取事件，并根据与 Home Assistant 所在位置的距离进行筛选，显示这些事件的信息。

<p class='img'>
  <img src='/home-assistant/images/screenshots/usgs-earthquake-hazards-program-feed-entities.png' />
</p>

实体（entity）会在每次从数据源更新时自动生成、更新和删除。每个实体都定义了纬度和经度，并会自动显示在地图上。以公里为单位的距离可作为每个实体的状态（state）获取。

<p class='img'>
  <img src='/home-assistant/images/screenshots/usgs-earthquake-hazards-program-feed-map.png' />
</p>

数据每 5 分钟更新一次。

## 配置

要集成美国地质调查局地震灾害计划数据源，请将以下几行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
geo_location:
  - platform: usgs_earthquakes_feed
    feed_type: "past_day_all_earthquakes"
```

```yaml
feed_type:
  description: 美国地质调查局地震灾害计划提供 20 个涵盖不同时间范围和震级的数据源。您必须从下面列出的数据源类型中选择一个。
  type: string
  required: true
minimum_magnitude:
  description: 要包含的地震的最小震级。
  required: false
  type: float
  default: 0.0
radius:
  description: 以 Home Assistant 坐标为中心、以公里为单位的半径范围，该范围内的地震事件将被包含。
  required: false
  type: float
  default: 50.0
latitude:
  description: 作为事件考虑范围中心的坐标的纬度。
  required: false
  type: string
  default: 在您的 `configuration.yaml` 中定义的纬度
longitude:
  description: 作为事件考虑范围中心的坐标的经度。
  required: false
  type: string
  default: 在您的 `configuration.yaml` 中定义的经度
```

### 支持的数据源类型

| 描述                                   | 数据源类型                           |
| -------------------------------------- | ------------------------------------ |
| 过去一小时 - 显著地震                  | `past_hour_significant_earthquakes`  |
| 过去一小时 - M4.5+ 地震                | `past_hour_m45_earthquakes`          |
| 过去一小时 - M2.5+ 地震                | `past_hour_m25_earthquakes`          |
| 过去一小时 - M1.0+ 地震                | `past_hour_m10_earthquakes`          |
| 过去一小时 - 所有地震                  | `past_hour_all_earthquakes`          |
| 过去一天 - 显著地震                    | `past_day_significant_earthquakes`   |
| 过去一天 - M4.5+ 地震                  | `past_day_m45_earthquakes`           |
| 过去一天 - M2.5+ 地震                  | `past_day_m25_earthquakes`           |
| 过去一天 - M1.0+ 地震                  | `past_day_m10_earthquakes`           |
| 过去一天 - 所有地震                    | `past_day_all_earthquakes`           |
| 过去 7 天 - 显著地震                   | `past_week_significant_earthquakes`  |
| 过去 7 天 - M4.5+ 地震                 | `past_week_m45_earthquakes`          |
| 过去 7 天 - M2.5+ 地震                 | `past_week_m25_earthquakes`          |
| 过去 7 天 - M1.0+ 地震                 | `past_week_m10_earthquakes`          |
| 过去 7 天 - 所有地震                   | `past_week_all_earthquakes`          |
| 过去 30 天 - 显著地震                  | `past_month_significant_earthquakes` |
| 过去 30 天 - M4.5+ 地震                | `past_month_m45_earthquakes`         |
| 过去 30 天 - M2.5+ 地震                | `past_month_m25_earthquakes`         |
| 过去 30 天 - M1.0+ 地震                | `past_month_m10_earthquakes`         |
| 过去 30 天 - 所有地震                  | `past_month_all_earthquakes`         |

## 状态属性

除了标准属性之外，每个实体还可以使用以下状态属性：

| 属性        | 描述                                                                                         |
| ----------- | -------------------------------------------------------------------------------------------- |
| latitude    | 地震的纬度。                                                                                 |
| longitude   | 地震的经度。                                                                                 |
| source      | `usgs_earthquakes_feed`，可与 `geo_location` 自动化触发器配合使用。                          |
| external_id | 数据源中用于标识该地震的外部 ID。                                                            |
| place       | 事件附近命名地理区域的文字描述。                                                             |
| magnitude   | 报告的地震震级。                                                                             |
| time        | 该事件发生的日期和时间。                                                                     |
| updated     | 该事件最近一次更新的日期和时间。                                                             |
| status      | 表示该事件是否已经过人工审核："automatic"（自动）、"reviewed"（已审核）、"deleted"（已删除） |
| type        | 地震事件的类型："earthquake"（地震）或 "quarry"（采石场爆破）。                              |

## 完整配置

```yaml
# Example configuration.yaml entry
geo_location:
  - platform: usgs_earthquakes_feed
    feed_type: "past_month_all_earthquakes"
    radius: 50
    minimum_magnitude: 0.0
    latitude: 35.899722
    longitude: -120.432778
```
## 卡片示例

假设您使用 `feed_type: past_week_all_earthquakes` 配置了此服务，您可以在仪表盘中使用以下卡片创建相应的地图卡片：
```yaml
type: map
geo_location_sources:
  - usgs_earthquakes_feed
entities:
  - zone.home
title: Nearby Earthquakes Last Week
```
