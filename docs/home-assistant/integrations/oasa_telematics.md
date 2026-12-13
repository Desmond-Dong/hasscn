---
title: OASA Telematics
ha_release: 0.92
ha_domain: oasa_telematics
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Public transport
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中集成希腊 OASA Telematics 的公交和无轨电车到站数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**OASA Telematics** 集成 集成将使用来自 [OASA Telematics](https://telematics.oasa.gr/en/) 的实时数据，为您提供雅典希腊公共交通的公交和无轨电车到站时间。

## 配置

将该 集成 集成添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: oasa_telematics
    route_id: YOUR_ROUTE_ID
    stop_id: "YOUR_STOP_ID"
```

`route_id` 可以通过在此链接中查找您想要的线路的"LineCode"来获取：

<https://telematics.oasa.gr/api/?act=webGetLines>

然后从此链接获取"RouteCode"：

`https://telematics.oasa.gr/api/?act=webGetRoutes&p1=LINE_CODE`（将"LINE_CODE"替换为您从第一个链接复制的"LineCode"）找到您需要的线路并复制 `RouteCode` 字段。

接下来，从此链接获取 `stop_id`：

`https://telematics.oasa.gr/api/?act=webGetStops&p1=ROUTE_CODE`（将"ROUTE_CODE"替换为您从上一个链接获取的"RouteCode"）找到您需要的站点并复制 `StopID` 字段。线路必须经过该站点，传感器才能正常工作。

```yaml
route_id:
  description: 公共交通线路的 id。
  required: true
  type: integer
stop_id:
  description: 公共交通站点的 id。
  required: true
  type: string
name:
  description: 此传感器的友好名称。
  required: false
  default: OASA Telematics
  type: string
```

## 示例

关于如何使用此传感器的更详细的示例：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: oasa_telematics
    route_id: 1965
    stop_id: "090006"
```
