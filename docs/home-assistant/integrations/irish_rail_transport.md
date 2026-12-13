---
title: Irish Rail Transport
ha_release: 0.57
ha_domain: irish_rail_transport
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Public transport
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@ttroy50'
ha_platforms:
  - sensor
description: 在 Home Assistant 中集成爱尔兰铁路（Irish Rail）出行时刻表数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Irish Rail Transport** 集成 集成将使用 RTPI 信息，为您提供距离爱尔兰铁路车站接下来两班列车（90 分钟内）发车的时间。

车站名称是爱尔兰铁路搜索网站上指定的完整车站名称，例如 `Tara Street` 或 `Dublin Connolly`。

要启用该传感器，请按照示例将数据添加到您的 `configuration.yaml` 文件中：
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: irish_rail_transport
    station: "Tara Street"
    name: "To Greystones"
```

```yaml
station:
  description: 车站名称。
  required: true
  type: string
direction:
  description: 列车方向。通常为 `Northbound` 或 `Southbound`。
  required: false
  type: string
destination:
  description: 用于筛选的目的地车站名称。
  required: false
  type: string
stops_at:
  description: 基于列车停靠站名称的可选筛选条件。
  required: false
  type: string
name:
  description: 此传感器的友好名称。
  required: false
  default: Next Train
  type: string
```

使用 `stops_at` 选项会为找到的每趟列车产生一次额外请求。因此，如果您查询的是繁忙的车站，建议您至少再使用一个其他筛选条件。例如：

```yaml
# Example full configuration.yaml entry
sensor:
  - platform: irish_rail_transport
    station: "Tara Street"
    direction: Southbound
    destination: Greystones
    stops_at: "Dun Laoghaire"
    name: "To Greystones"
```

上面的示例将显示从 `Tara Street` 车站出发、经 `Dun Laoghaire` 前往 `Greystones` 的接下来 2 班 `Southbound` 列车：
