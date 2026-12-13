---
title: London Air
ha_release: 0.52
ha_domain: london_air
ha_integration_type: service
ha_category:
  - Air quality & pollen
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_config_flow: true
ha_codeowners:
  - '@MichaelMKKelly'
ha_platforms:
  - sensor
description: 按区域和污染物类型显示伦敦空气质量的当前状态。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**London Air** 集成 集成会查询由帝国理工学院提供的[伦敦空气质量数据源](https://api.erg.ic.ac.uk/AirQuality/Hourly/MonitoringIndex/GroupName=London/Json)。系统会为您选择的每个伦敦行政区添加一个传感器。每个传感器的状态即为该行政区的整体空气质量。可以选择所有伦敦行政区，但并非所有行政区都有可用数据，而且哪些行政区有数据也可能随时间变化。

一个行政区可以在其境内不同地理位置拥有多个监测站点，每个站点最多可监测六种不同的污染物。这些污染物包括一氧化碳（CO）、二氧化氮（NO2）、臭氧（O3）、二氧化硫（SO2）以及 PM2.5 和 PM10 颗粒物，具体描述见 [API 文档](https://api.erg.ic.ac.uk/AirQuality/Information/Species/Json)。每个站点的 `latitude` 和 `longitude` 可以通过传感器的 `data` 属性访问，该站点监测的污染物详情也是如此。传感器的 `sites` 属性显示该传感器覆盖了多少个监测站点。传感器的 `updated` 属性标明数据最后一次发布的时间。

## 配置

要将 London Air service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=london_air)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=london_air) 按钮。

- 搜索 **London Air** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Locations`**：要追踪的伦敦行政区。默认选择所有行政区。

## 数据更新

**London Air** 集成每 30 分钟轮询一次数据源。该数据源每小时更新一次，但更新时间可能会有所变化。

## 传感器属性

要查看传感器 `data` 属性中的可用数据，请使用 [![Open **Settings** > **Tools** > **Template** in your Home Assistant instance.](https://my.home-assistant.io/badges/tools_template.svg)](https://my.home-assistant.io/redirect/tools_template/)。`data` 包含一个受监测站点的列表，监测站点的数量由 `sites` 属性给出。如果某个传感器有四个站点，可以使用 `data[3]` 通过索引站点列表来访问第四个站点。每个站点是一个包含多个字段的字典，其中包括该站点的 `latitude` 和 `longitude`、`pollutants_status`、`site_code`、`site_name` 和 `site_type`。字段 `number_of_pollutants` 标明监测了多少种污染物（最多六种），字段 `pollutants` 返回一个包含每种污染物数据的列表。要访问站点零的列表中的第一种污染物，请使用 `attributes.data[0].pollutants[0]`。`pollutants` 中的每个条目都是一个字典，包含污染物的 `code`、`description`、`index`、`quality` 以及 `summary` 字段。然后可以添加[模板传感器](/home-assistant/integrations/template)来显示这些属性，例如：

```yaml
# Example template sensors
template:
  - sensor:
    - name: "Updated"
      state: "{{ state_attr('sensor.merton', 'updated') }}"
    - name: "Merton PM10"
      state: >
        {{ state_attr('sensor.merton', 'data')[0].pollutants
           | selectattr('code', 'eq', 'PM10')
           | map(attribute='summary')
           | first }}
    - name: "Westminster NO2"
      state: >
        {{ state_attr('sensor.westminster', 'data')[0].pollutants
           | selectattr('code', 'eq', 'NO2')
           | map(attribute='summary')
           | first }}
```
