---
title: World Air Quality Index (WAQI)
ha_release: 0.34
ha_domain: waqi
ha_integration_type: service
ha_category:
  - Air quality & pollen
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@joostlek'
ha_platforms:
  - diagnostics
  - sensor
description: 在 Home Assistant 中设置世界空气质量指数（World Air Quality Index）传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# World Air Quality Index (WAQI)

**世界空气质量指数（WAQI）**集成将查询[世界空气质量指数](https://aqicn.org/city/beijing/)服务，以检查一组特定地点的 AQI 值。生成的指数将作为传感器输出添加到 Home Assistant 中。

## 设置

此传感器需要 API 令牌。请在 [AQICN API 令牌](https://aqicn.org/data-platform/token/#/)获取。

## 配置

要将 World Air Quality Index (WAQI) service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=waqi)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=waqi) 按钮。

- 搜索 **World Air Quality Index (WAQI)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

报告的数值是该地点的整体空气质量指数。该指数的数值可解释如下：

| AQI       |               状态               | 描述                                                                                                                                                                   |
|-----------|:----------------------------------:|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 0 - 50    |              **优**              | 空气质量被认为令人满意，空气污染几乎不构成风险或没有风险                                                                                             |
| 51 - 100  |            **良**            | 空气质量可以接受；然而，对于极少数对空气污染异常敏感的人群，某些污染物可能会带来中等程度的健康隐患 |
| 101 - 150 | **对敏感人群不健康** | 敏感群体的成员可能会出现健康影响。一般公众不太可能受到影响                                                                    |
| 151 - 200 |           **不健康**            | 所有人都可能开始出现健康影响；敏感群体的成员可能会出现更严重的健康影响                                                       |
| 201 - 300 |         **非常不健康**         | 紧急状况的健康警告。全体人群都更有可能受到影响                                                                                  |
| 301+      |           **危险**            | 健康警报：所有人都可能出现更严重的健康影响

有关 AQI 的更多信息，请参阅 [EPA 的 AirNOW 网站](https://www.airnow.gov/aqi/aqi-basics/)。
