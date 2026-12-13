---
title: FAA Delays
ha_release: 2021.3
ha_domain: faa_delays
ha_integration_type: service
ha_category:
  - Flights
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@ntilley905'
ha_platforms:
  - binary_sensor
description: 关于如何在 Home Assistant 中使用 FAA Delays 数据的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# FAA Delays

**FAA Delays** 集成 集成基于 [FAA's National Airspace System Status](https://nasstatus.faa.gov/) 收集并显示美国机场的延误信息。

测量的数据包括：

- 地面延误
- 地面停止
- 到达/出发延误
- 关闭

## 配置

要将 FAA Delays service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=faa_delays)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=faa_delays) 按钮。

- 搜索 **FAA Delays** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的机场

输入的机场必须是美国机场的有效 IATA 机场代码。您可以在 [Airnav](https://airnav.com/airports/) 上查找 FAA 标识符来找到此代码。

## 附加延误信息

添加的每个机场将提供 5 个二进制传感器，每种延误类型对应一个。每个传感器中都有以属性形式列出的附加信息，具体取决于延误类型。每种延误类型都具有下面列出的属性：

- 地面延误
  - 平均延误时间
  - 延误原因
- 地面停止
  - 停止的预计结束时间
  - 延误原因
- 到达/出发延误
  - 最小延误时间
  - 最大延误时间
  - 延误趋势（增加/减少）
  - 延误原因
- 关闭
  - 关闭开始时间（begin）
  - 关闭结束时间（end）
