---
title: Environment Agency Flood Gauges
ha_release: 0.115
ha_domain: eafm
ha_integration_type: service
ha_category:
  - Public warnings
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@Jc2k'
ha_platforms:
  - sensor
description: 通过 UK Environment Agency API 集成监测附近水位，为洪水做好准备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Environment Agency Flood Gauges

**Environment Agency Flood Gauges** 集成 集成提供了与 [UK Environment Agency Flood Monitoring](https://environment.data.gov.uk/flood-monitoring/doc/reference) API 的集成，以提供附近水位的传感器。结合 Home Assistant 的通知功能，如果附近的河流可能会淹没您当地的自行车道或村庄唯一的出路，您可以收到警告。

:::important
UK Environment Agency Flood Monitoring 仅提供英格兰的数据——北爱尔兰、苏格兰和威尔士拥有各自的洪水管理机构。
:::

## 配置

Home Assistant 通过 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) > **Environment Agency Flood Gauges** 提供洪水监测集成。

系统会提示您选择一个监测站。您可以在洪水信息服务[网站](https://check-for-flooding.service.gov.uk/river-and-sea-levels)上找到附近监测站的名称。如果存在多个同名监测站，您可以使用 ID 筛选出正确的一个。ID 可以在洪水信息服务 URL 的末尾找到，例如对于 "Westminster"（`https://check-for-flooding.service.gov.uk/station/7389`），ID 就是 `7389`。

该监测站的传感器随后应会出现在您的 Home Assistant 实例中。
