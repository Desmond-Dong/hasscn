---
title: AirVisual Pro
ha_release: 2023.1
ha_domain: airvisual_pro
ha_integration_type: device
ha_category:
  - Air quality
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@bachya'
ha_platforms:
  - diagnostics
  - sensor
description: 如何在 Home Assistant 中使用 AirVisual Pro 设备的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# AirVisual Pro

**AirVisual Pro** 集成 允许用户从 [AirVisual Node/Pro 设备](https://www.iqair.com/air-quality-monitors/airvisual-pro) 获取数据。与设备的通信通过本地网络进行。

## 确定密码

您需要设备的 Samba 密码，该密码[可在设备上找到](https://support.iqair.com/en/articles/3029331-download-the-airvisual-node-pro-s-data-using-samba)。

## 配置

要将 AirVisual Pro device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airvisual_pro)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airvisual_pro) 按钮。

- 搜索 **AirVisual Pro** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器类型

AirVisual Pro 设备 会创建多种 传感器：

- 空气质量指数（AQI）
- 电池电量
- 二氧化碳（CO2）
- 湿度
- 颗粒物（<= 0.1 μm）（PM0.1）
- 颗粒物（<= 2.5 μm）（PM2.5）
- 颗粒物（<= 10 μm）（PM10）
- 温度
- 挥发性有机化合物（VOC）
