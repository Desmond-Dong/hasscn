---
title: GeoRSS
ha_release: 0.55
ha_domain: geo_rss_events
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Web & data connectors
  - Public warnings
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@exxamalte'
ha_platforms:
  - sensor
description: 在 Home Assistant 中设置 GeoRSS 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**GeoRSS** 集成 会从 GeoRSS 信息源中获取事件，并显示这些事件的信息，按与 Home Assistant 所在位置的距离进行过滤，并按类别分组。

当家庭附近意外发生事件，而 GeoRSS 信息源中又包含许多代表远处无关条目的事件时，此 集成 尤其有用。典型的例子是森林火灾警报或地震。

<p class='img'>
  <img src='/home-assistant/images/screenshots/geo-rss-incidents-group-screenshot.png' />
</p>

用于比较距离的参考点默认由基本配置中的 `latitude` 和 `longitude` 定义。

仅会考虑信息源中以 *georss.org* 格式定义为 `point` 或 `polygon`，或以 *WGS84 latitude/longitude* 形式定义位置的条目。

数据每 5 分钟更新一次。

## 配置

要启用 GeoRSS 事件传感器，请将以下几行添加到您的 `configuration.yaml` 文件中。
这是一个示例配置，显示来自 NSW Rural Fire Service 的森林火灾事件。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: geo_rss_events
    name: NSW Fire Service
    url: https://www.rfs.nsw.gov.au/feeds/majorIncidents.xml
    unit_of_measurement: "Incidents"
    categories:
      - 'Emergency Warning'
      - 'Watch and Act'
      - 'Advice'
```

```yaml
url:
  description: GeoRSS 信息源的完整 URL。
  required: true
  type: string
name:
  description: 传感器的名称，用于生成实体 id。
  required: false
  type: string
  default: Event Service
latitude:
  description: 事件考虑范围的中心坐标纬度。
  required: false
  type: string
  default: Latitude defined in your `configuration.yaml`
longitude:
  description: 事件考虑范围的中心坐标经度。
  required: false
  type: string
  default: Longitude defined in your `configuration.yaml`
radius:
  description: 以 Home Assistant 坐标为中心、考虑事件的距离范围（单位：公里）。
  required: false
  type: string
  default: 20km
categories:
  description: GeoRSS 信息源中事件类别名称的列表。每个定义的类别都会创建一个单独的传感器。
  required: false
  type: list
  default: Default is to join events from all categories into an 'Any' category.
unit_of_measurement:
  description: 在 GeoRSS 信息源中找到的事件类型。
  required: false
  type: string
  default: Events
```

## 信息源示例

### 森林火灾警报

```yaml
sensor:
  - platform: geo_rss_events
    name: Qld Fire and Emergency Services
    url: https://www.qfes.qld.gov.au/data/alerts/bushfireAlert.xml
    unit_of_measurement: "Alerts"
  - platform: geo_rss_events
    name: TasALERT
    url: https://alert.tas.gov.au/data/incidents-and-alerts.xml
    unit_of_measurement: "Alerts"
  - platform: geo_rss_events
    name: WA Department of Fire and Emergency Services
    url: https://www.emergency.wa.gov.au/data/incident_FCAD.rss
  - platform: geo_rss_events
    name: ACT Emergency Services Agency
    url: https://www.esa.act.gov.au/feeds/currentincidents.xml
```

### 地震警报

```yaml
sensor:
  - platform: geo_rss_events
    name: USGS All Earthquakes
    url: https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.atom
    categories:
      - 'Past Hour'
      - 'Past Day'
  - platform: geo_rss_events
    name: BGS Worldwide Earthquakes
    url: http://earthquakes.bgs.ac.uk/feeds/WorldSeismology.xml
    categories:
      - 'EQMH'
  - platform: geo_rss_events
    name: Recent significant earthquake reports (Canada)
    url: https://www.earthquakescanada.nrcan.gc.ca/cache/earthquakes/canada-en.atom
    categories:
      - 'Earthquake Report'
```
