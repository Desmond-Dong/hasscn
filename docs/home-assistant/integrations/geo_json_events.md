---
title: GeoJSON
ha_release: 0.79
ha_domain: geo_json_events
ha_integration_type: service
ha_category:
  - Web & data connectors
  - Public warnings
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@exxamalte'
ha_platforms:
  - geo_location
description: 关于如何将 GeoJSON 数据源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# GeoJSON

**GeoJSON** 集成允许您从 GeoJSON 数据源中摄取事件。它会从数据源中检索事件，并显示按与 Home Assistant 位置的距离过滤后的事件信息。
GeoJSON 数据源中的所有条目都必须定义一个 `geometry`，通常是一个包含地理坐标的点或多边形。此外，该平台会在条目的 `properties` 中查找 `title` 键，并将其用作实体的名称。

每次从 GeoJSON 数据源更新时，实体都会自动生成、更新和删除。每个实体都定义了纬度和经度，并会自动显示在地图上。以公里为单位的距离可作为每个实体的状态。

数据每 5 分钟更新一次。

## 配置

要将 GeoJSON service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=geo_json_events)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=geo_json_events) 按钮。

- 搜索 **GeoJSON** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 状态属性

除了标准属性之外，每个实体还可以使用以下状态属性：

| 属性        | 描述                                                                                |
|-------------|-------------------------------------------------------------------------------------|
| latitude    | 事件的纬度。                                                                        |
| longitude   | 事件的经度。                                                                        |
| source      | `geo_json_events`，可与 `geo_location` 自动化触发器配合使用。                       |
| external_id | 数据源中用于标识该事件的外部 ID。                                                   |
