---
title: Arve
ha_release: 2024.5
ha_domain: arve
ha_integration_type: hub
ha_category:
  - Air quality
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@ikalnyi'
ha_platforms:
  - sensor
description: 将 Arve 集成到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Arve

**Arve** 集成 提供监测真实空气质量数据的功能，数据来自您的 [Arve](https://www.arveair.com) 设备的测量结果。

## 配置

要将 Arve hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=arve)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=arve) 按钮。

- 搜索 **Arve** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

要为 Arve 设备创建集成，您需要填写两个必填字段：
_Home Assistant access token_ 和 _Arve customer token_。
_Home Assistant access token_ 和 _Arve customer token_ 可由用户在 [Arve 网络平台](https://dashboard.arveair.com) 上获取。

## 测量实体

目前，Arve 设备具有以下测量实体：

| 实体名称 | 测量单位 |
| ----------- | ------------------- |
| AQI         |                     |
| CO2         | ppm                 |
| Humidity    | %                   |
| PM10        | µg/m³               |
| PM25        | µg/m³               |
| Temperature | °C                  |
| TVOC        |                     |

说明：

AQI - 空气质量指数；

CO2 - 以百万分率（ppm）为单位的二氧化碳测量值；

Humidity - 湿度百分比；

PM10 - 直径小于 10&nbsp;µm 的颗粒物浓度；

PM25 - 直径小于 2.5&nbsp;µm 的颗粒物浓度；

Temperature - 以摄氏度为单位的温度测量值；

TVOC - 总挥发性有机化合物指数。
