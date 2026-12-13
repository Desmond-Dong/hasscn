---
title: Weather
ha_release: 0.32
ha_domain: weather
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 关于如何在 Home Assistant 中设置天气（Weather）平台的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Weather

**天气（Weather）**集成从网络服务收集气象信息，并显示给定位置的天气状况及其他详细信息。

:::note
**构建块集成**

此 weather 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。

构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 weather 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。

如果您的某个集成具有此构建块，本页面将记录 weather 构建块所提供的功能。
:::

要查看天气集成列表，请在集成页面上选择[天气类别](/home-assistant/integrations/#weather)。

请阅读您所用天气提供商的集成文档，了解如何进行设置。

Home Assistant 目前支持免费的天气服务，其中部分服务需要注册。

## 状态与状态属性

天气实体的状态用于指示当前的整体天气状况，例如“多云”或“晴天”。

### 天气状况映射

`weather` 实体可以提供下面列出的状况作为其状态：

- **晴朗，夜间**：夜间天空晴朗。`clear-night`。
- **多云**：天空中有许多云。`cloudy`。
- **雾**：有浓雾或雾气，能见度降低。`fog`。
- **冰雹**：正在下冰雹。`hail`。
- **雷电**：正在发生闪电/雷暴。`lightning`。
- **雷电，雨天**：正在发生闪电/雷暴并伴有降雨。`lightning-rainy`。
- **局部多云**：天空部分被云覆盖。`partlycloudy`。
- **大雨**：正在下大雨。`pouring`。
- **雨天**：正在下雨。`rainy`。
- **雪天**：正在下雪。`snowy`。
- **雪天，雨天**：同时下雪和下雨。`snowy-rainy`。
- **晴天**：天空晴朗，阳光明媚。`sunny`。
- **大风**：正在刮风。`windy`。
- **大风，多云**：刮风且多云。`windy-variant`。
- **异常**：正在发生异常天气状况。`exceptional`。

### 状态属性

详细的天气状况以及这些状况所使用的计量单位由状态属性表示。天气实体可能不支持所有状态属性。

```yaml
apparent_temperature: 12.0
cloud_coverage: 0
dew_point: 5.0
humidity: 76
precipitation_unit: mm
pressure: 1019
pressure_unit: hPa
temperature: 14.2
temperature_unit: °C
uv_index: 2
visibility: 10
visibility_unit: km
wind_bearing: 260
wind_gust_speed: 51.56
wind_speed: 35.17
wind_speed_unit: km/h
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 示例

<details>
<summary>使用 get_forecasts 的模板传感器示例</summary>

包含每小时天气预报的[模板传感器](/home-assistant/integrations/template#yaml-configuration)示例

```yaml
template:
  - triggers:
      - trigger: time_pattern
        hours: /1
    actions:
      - action: weather.get_forecasts
        data:
          type: hourly
        target:
          entity_id: weather.home
        response_variable: hourly
    sensor:
      - name: Temperature forecast next hour
        unique_id: temperature_forecast_next_hour
        state: >
          {{
            hourly['weather.home'].forecast[0].temperature
          }}
        unit_of_measurement: "°C"
```

</details>

<details>
<summary>动作响应示例</summary>

```yaml
weather.tomorrow_io_home_nowcast:
  forecast:
    - datetime: "2023-12-07T13:00:00+00:00"
      condition: cloudy
      precipitation_probability: 0
      wind_bearing: 241.19
      temperature: 0.1
      dew_point: -1.9
      wind_speed: 16.88
      precipitation: 0
      humidity: 86
    - datetime: "2023-12-07T14:00:00+00:00"
      condition: cloudy
      precipitation_probability: 0
      wind_bearing: 232.41
      temperature: 0.8
      dew_point: -2.8
      wind_speed: 17.82
      precipitation: 0
      humidity: 77
    - datetime: "2023-12-07T15:00:00+00:00"
      condition: cloudy
      precipitation_probability: 0
      wind_bearing: 236.09
      temperature: 1.1
      dew_point: -2.6
      wind_speed: 17.89
      precipitation: 0
      humidity: 77
weather.toronto_forecast:
  forecast:
    - datetime: "2023-12-07T14:00:00+00:00"
      condition: snowy
      precipitation_probability: 40
      temperature: 0
    - datetime: "2023-12-07T15:00:00+00:00"
      condition: snowy
      precipitation_probability: 40
      temperature: 0
    - datetime: "2023-12-07T16:00:00+00:00"
      condition: snowy
      precipitation_probability: 40
      temperature: 0
```

</details>
