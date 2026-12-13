---
title: WeatherflowCloud
ha_release: 2024.3
ha_domain: weatherflow_cloud
ha_integration_type: hub
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@jeeftor'
ha_platforms:
  - sensor
  - weather
description: 有关如何通过 WeatherFlow 云将您的 WeatherFlow Tempest 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# WeatherflowCloud

**WeatherFlow Cloud** 集成 集成提供基于云的 Tempest 气象站预报和观测数据。要进行设置，您需要从 Tempest 账户获取一个[个人访问令牌](https://apidocs.tempestwx.com/reference/quick-start)。

## 我应该使用哪个集成？

WeatherFlow 设备有两种集成，您不必只选择其中一种。

- [WeatherFlow](/home-assistant/integrations/weatherflow/) 是仅限本地、基于 UDP 的集成，直接从设备读取数据。此集成要求 Home Assistant 服务器和 WeatherFlow 设备位于同一子网中。

- [WeatherFlow Cloud](/home-assistant/integrations/weatherflow_cloud/) 是基于云的集成，与 Tempest 应用中可用的数据高度一致，对大多数用户来说可能是一个很好的起点，因为它同时提供预报和传感器数据。

## 配置

要将 WeatherflowCloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=weatherflow_cloud)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=weatherflow_cloud) 按钮。

- 搜索 **WeatherflowCloud** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 温度传感器

| 传感器 | 描述 |
| --- | --- |
| 露点 | 空气必须冷却到该温度才能被水蒸气饱和。 |
| 体感温度 | 结合温度和湿度来确定体感温度的指数。 |
| 炎热指数 | 在实际气温基础上考虑相对湿度后，衡量炎热程度的指标。 |
| 温度 | 该区域当前的热度或温度强度。 |
| 湿球黑球温度 | 用于估算温度、湿度、风速和太阳辐射对人体影响的综合温度。 |
| 湿球温度 | 在当前环境条件下，仅通过水的蒸发所能达到的最低温度。 |
| 风寒指数 | 由于低温空气流过而导致体温下降的程度。 |

### 空气传感器

| 传感器 | 描述 |
| --- | --- |
| 空气密度 | 地球大气单位体积的质量。 |
| 气压（本站） | 地球表面大气施加的压力。 |
| 海平面气压 | 平均海平面处的大气压。 |
| 站点气压 | 气象站所在高度的大气压。 |

### 雷电传感器

| 传感器 | 描述 |
| --- | --- |
| 雷击次数 | 雷击的总次数。 |
| 最近 1 小时雷击次数 | 过去一小时内的雷击次数。 |
| 最近 3 小时雷击次数 | 过去三小时内的雷击次数。 |
| 最近雷击 | 最近一次雷击。 |
| 最近雷击距离 | 最近一次雷击的距离。 |

## 天气状况

Home Assistant 的 `weather` 实体将其当前状态报告为一组固定的状况值之一，这些值列在 Weather 集成页面的[状况映射](/home-assistant/integrations/weather/#condition-mapping)下。WeatherFlow API 返回更多的状况标识符，因此此集成将每个 WeatherFlow 值映射到最接近的 Home Assistant 状况。由于两者之间不存在一一对应关系，Home Assistant 中显示的状态可能与 Tempest 应用中显示的状况略有不同。

从 WeatherFlow 状况到 Home Assistant 天气状态的映射如下：

- `clear-day` 报告为 `sunny`
- `clear-night` 报告为 `clear-night`
- `cloudy` 报告为 `cloudy`
- `foggy` 报告为 `fog`
- `partly-cloudy-day` 报告为 `partlycloudy`
- `partly-cloudy-night` 报告为 `partlycloudy`
- `possibly-rainy-day` 报告为 `rainy`
- `possibly-rainy-night` 报告为 `rainy`
- `possibly-sleet-day` 报告为 `snowy-rainy`
- `possibly-sleet-night` 报告为 `snowy-rainy`
- `possibly-snow-day` 报告为 `snowy`
- `possibly-snow-night` 报告为 `snowy`
- `possibly-thunderstorm-day` 报告为 `lightning-rainy`
- `possibly-thunderstorm-night` 报告为 `lightning-rainy`
- `rainy` 报告为 `rainy`
- `sleet` 报告为 `snowy-rainy`
- `snow` 报告为 `snowy`
- `thunderstorm` 报告为 `lightning`
- `windy` 报告为 `windy`
