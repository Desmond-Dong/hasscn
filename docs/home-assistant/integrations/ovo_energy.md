---
title: OVO Energy
ha_release: 0.114
ha_domain: ovo_energy
ha_integration_type: service
ha_category:
  - Meters & monitoring
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@timmo001'
ha_platforms:
  - sensor
description: 将 OVO Energy 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# OVO Energy

**OVO Energy** 集成允许您在 Home Assistant 中监控您的能源消耗数据。

目前，此集成仅支持英国的 OVO Energy。

## 配置

要将 OVO Energy service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ovo_energy)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ovo_energy) 按钮。

- 搜索 **OVO Energy** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

此集成为 OVO Energy 提供了几个传感器：

- Last Electricity Reading - 上一次电表读数消耗量（kWh）。
- Last Gas Reading - 上一次燃气表读数消耗量（kWh）。
- Last Electricity Cost - 上一次电表读数的电费。
- Last Gas Cost - 上一次燃气表读数的燃气费。
