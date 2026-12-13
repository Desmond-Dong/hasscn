---
title: National Weather Service (NWS)
ha_release: 0.99
ha_domain: nws
ha_integration_type: service
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@MatthewFlamm'
  - '@kamiyo'
ha_platforms:
  - diagnostics
  - sensor
  - weather
description: 在 Home Assistant 中集成 National Weather Service 数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# National Weather Service (NWS)

**NWS** 集成 使用 [National Weather Service](https://www.weather.gov) Web API 作为您所在位置气象数据的来源。

## 配置

要将 National Weather Service (NWS) service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nws)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nws) 按钮。

- 搜索 **National Weather Service (NWS)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

根据 [API 文档](https://www.weather.gov/documentation/services-web-api/)，API 密钥需要一个字符串，并且建议在字符串中包含一个电子邮件地址。

提供 METAR 站点代码是可选的，如果不提供，将选择距离经纬度最近的站点。如果未提供站点，附近站点的列表将以 `DEBUG` 级别打印到日志中。站点也可以在 [NOAA 网站](https://www.cnrfc.noaa.gov/metar.php)上查找。只有三个字符的代码，例如 `ADW`，应加上字母 K 前缀，即 `KADW`。

配置中的每个条目都会创建一个天气实体。每小时和白天/夜间预报通过 [`weather.get_forecasts` 动作](/home-assistant/integrations/weather#action-weatherget_forecasts)提供。每个预报所提供的时间是该预报的开始时间。配置后还会创建传感器作为已禁用的实体，用户可以启用它们。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 详情

有关 API 的详细信息，请参阅 [NWS API 文档](https://www.weather.gov/documentation/services-web-api)。数据检索使用了 [pynws](https://github.com/MatthewFlamm/pynws) 库。
