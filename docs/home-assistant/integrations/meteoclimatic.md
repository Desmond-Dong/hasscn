---
title: Meteoclimatic
ha_release: 2021.6
ha_domain: meteoclimatic
ha_integration_type: service
ha_category:
  - Weather & alerts
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@adrianmo'
ha_platforms:
  - sensor
  - weather
description: 关于如何在 Home Assistant 中集成 Meteoclimatic 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Meteoclimatic

**Meteoclimatic** 集成 集成使用 [Meteoclimatic](https://www.meteoclimatic.net/) 网络服务作为您所在位置的气象数据来源。位置基于 Meteoclimatic 气象站代码（例如：`ESCAT4300000043206B`），报告的天气数据取决于每个气象站的能力。

Home Assistant 目前支持以下平台：

- 天气
- [传感器](#sensor)

它显示当前天气，以及包含每日最大值和最小值的各个传感器。

## 配置

要将 Meteoclimatic service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=meteoclimatic)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=meteoclimatic) 按钮。

- 搜索 **Meteoclimatic** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

此集成提供以下传感器：

|名称|描述|
|----|-----------|
|每日最大湿度|过去 24 小时内的最大湿度（%）|
|每日最大气压|过去 24 小时内的最大气压（hPa）|
|每日最高温度|过去 24 小时内的最高温度（°C）|
|每日最大风速|过去 24 小时内的最大风速（km/h）|
|每日最小湿度|过去 24 小时内的最小湿度（%）|
|每日最小气压|过去 24 小时内的最小气压（hPa）|
|每日最低温度|过去 24 小时内的最低温度（°C）|
|每日降水量|过去 24 小时内的累计降水量（mm）|
|湿度|当前湿度（%）|
|气压|当前气压（hPa）|
|温度|当前温度（°C）|
|风向|当前风向（°）|
|风速|当前风速（km/h）|

警告：由于并非所有气象站都具有相同的能力，某些传感器可能不适用于某些气象站。只有在 Meteoclimatic 提供数据可用时，才会添加相应的传感器。
