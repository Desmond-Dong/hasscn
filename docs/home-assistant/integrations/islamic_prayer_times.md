---
title: Islamic Prayer Times
ha_release: 0.85
ha_domain: islamic_prayer_times
ha_integration_type: service
ha_category:
  - Calendars & to-dos
ha_iot_class: calculated
ha_config_flow: true
ha_codeowners:
  - '@engrbm87'
  - '@cpfair'
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中集成 Islamic Prayer Times 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Islamic Prayer Times

**Islamic Prayer Times**（伊斯兰祷告时间）集成 以传感器（sensor）的形式显示穆斯林的各种祷告时间。

此平台使用以下计算方法计算祷告时间：

- Shia Ithna-Ansari
- Islamic Society of North America
- University of Islamic Sciences, Karachi
- Muslim World League
- Umm Al-Qura University, Makkah
- Egyptian General Authority of Survey
- Institute of Geophysics, University of Tehran
- Gulf Region
- Kuwait
- Qatar
- Majlis Ugama Islam Singapura, Singapore
- Union Organization islamic de France
- Diyanet İşleri Başkanlığı, Turkiye
- Spiritual Administration of Muslims of Russia
- Moonsighting Committee Worldwide

## 配置

要将 Islamic Prayer Times service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=islamic_prayer_times)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=islamic_prayer_times) 按钮。

- 搜索 **Islamic Prayer Times** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 集成传感器

该集成会添加以下传感器：

sensors:
  - fajr: 显示今天的晨礼（fajr）祷告时间。
  - sunrise: 显示今天的日出时间，即晨礼祷告的结束时间。这是一个计算字段，可能与天文日出时间不完全相同。
  - dhuhr: 显示今天的晌礼（dhuhr）祷告时间。
  - asr: 显示今天的晡礼（asr）祷告时间。
  - maghrib: 显示今天的昏礼（maghrib）祷告时间。
  - isha: 显示今天的宵礼（isha）祷告时间。
  - midnight: 显示今天的午夜时间，即宵礼祷告的结束时间。这是一个计算字段，与凌晨 12 点不同。

## 配置

### 祷告计算方法

默认值：Islamic Society of North America

祷告时间的计算方法。不同方法代表关于如何计算时间的不同思想流派。如果未指定，默认为 Islamic Society of North America。

### 纬度调整方法

默认值：Middle of the night

用于调整高纬度地区时间的方法——例如，如果您在英国或瑞典查询时间。

### 午夜模式

默认值：Standard (mid sunset to sunrise)

### 学派

默认值：Shafi

用于调整晡礼（Asr）时间计算的方法，如果未指定，默认为 Shafi。
