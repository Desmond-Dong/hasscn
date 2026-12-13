---
title: Aurora
ha_release: 0.39
ha_domain: aurora
ha_integration_type: service
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@djtimca'
ha_platforms:
  - binary_sensor
  - sensor
description: 了解极光何时可能在您所在位置可见 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Aurora

**Aurora** 集成 使用 [NOAA 极光预报](https://www.swpc.noaa.gov/products/aurora-30-minute-forecast) 操作，根据当前的太阳耀斑活动，让您知道未来 30 分钟内极光是否可能在您的家庭位置可见。

此服务返回一个 0-100 的数字，表示在您的纬度/经度处当前可见极光的可能性。默认情况下，此传感器设置为当您所在位置的报告可能性 > 75 时触发。它每 5 分钟更新一次。

## 配置

要将 Aurora service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aurora)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aurora) 按钮。

- 搜索 **Aurora** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

您可以通过多次添加该集成来配置多个位置。

## 选项

安装后，您可以通过点击集成上的“选项”链接来调整此位置的阈值。

## 传感器

该集成将为您配置的每个位置添加两个传感器：

|传感器类型|值|描述|
|-|-|-|
|binary_sensor|on/off|on = 极光可见概率高，off = 可见概率低|
|sensor|% 值|可见概率百分比|
