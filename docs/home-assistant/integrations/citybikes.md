---
title: CityBikes
ha_release: 0.49
ha_domain: citybikes
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Public transport
  - Bikes & scooters
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 将 CityBikes API 的数据集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**CityBikes** 集成 集成会监控所选区域内共享单车站点的自行车可用情况。数据由 [CityBikes](https://citybik.es/#about) 提供，该服务支持世界各地的共享单车系统。

## 配置

要启用该集成，请将以下几行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry (using radius)
sensor:
  - platform: citybikes
    radius: 200
```

```yaml
name:
  description: 该组被监控站点的基础名称。该组中每个被监控站点的实体 ID 都会以此基础名称作为前缀，同时还会加上网络 ID。
  required: false
  type: string
network:
  description: 要轮询的共享单车系统名称。
  required: false
  default: 默认为在被监控位置运营的系统。
  type: string
latitude:
  description: 被监控位置周围的纬度，自行车站点将围绕该位置进行监控。
  required: false
  default: 默认为您的 `configuration.yaml` 文件中的纬度。
  type: string
longitude:
  description: 被监控位置周围的经度，自行车站点将围绕该位置进行监控。
  required: false
  default: 默认为您的 `configuration.yaml` 文件中的经度。
  type: string
radius:
  description: 围绕被监控位置的半径（单位为米或英尺，取决于 Home Assistant 的配置）。只有距离小于该值的站点才会被监控。`radius` 和 `stations` 必须提供其中之一。
  required: false
  type: integer
stations:
  description: 要监控的特定站点列表。该列表应包含站点的 `ID` 或 `UID`，可从 CityBikes API 获取。`radius` 和 `stations` 必须提供其中之一。
  required: false
  type: list
```

## 示例

更多配置示例：

```yaml
# Example configuration.yaml entry (using a list of stations)
sensor:
  - platform: citybikes
    name: Work Stations
    stations:
      - 123
      - 145
      - 436
```
