---
title: Swiss Hydrological Data
ha_release: 0.22
ha_domain: swiss_hydrological_data
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Weather & alerts
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@fabaff'
ha_platforms:
  - sensor
description: 在 Home Assistant 中集成瑞士水域水文数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Swiss Hydrological Data** 集成 集成将向您显示瑞士河流和湖泊的详细信息（温度、水位和流量）。

## 设置

[站点概览](https://www.hydrodaten.admin.ch/en/stations-and-data.html) 包含所有可用测量点的列表，可帮助您确定配置所需的站点 ID。

## 配置

要启用此 集成 集成，请将以下行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: swiss_hydrological_data
    station: STATION_ID
    monitored_conditions:
      - temperature
      - level
      - discharge
```

```yaml
station:
  description: 测量点的 ID。
  required: true
  type: string
monitored_conditions:
  description: 您要使用的测量列表。可用值为 `temperature`、`level` 或 `discharge`。
  required: false
  type: list
  default: temperature
```

传感器会通过其属性为所有可用条件公开额外的值：

- `max-24h`：过去 24 小时内的最大测量值。
- `mean-24h`：过去 24 小时内的平均测量值。
- `min-24h`：过去 24 小时内的最小测量值。
- `station_update`：Home Assistant 中的传感器更新与来自站点的更新之间存在时间间隔。如果您要基于水体的流量构建自动化，请包含这些信息。

:::note
由于数据来源的原因，传感器显示的不是最新测量值，而是上一小时的测量值。某些站点也不提供某些测量的数据。
:::

水文测量数据来自[瑞士联邦环境办公室（Bundesamt für Umwelt - Abt. Hydrologie）](https://www.hydrodaten.admin.ch/)，每 10 分钟更新一次。
