---
title: RAPT Bluetooth
ha_release: 2023.5
ha_domain: rapt_ble
ha_integration_type: device
ha_category:
  - Cooking
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@sairon'
ha_platforms:
  - sensor
description: 关于如何将在蓝牙模式下配置的 RAPT Pill 比重计集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# RAPT Bluetooth

将 [RAPT Pill](https://kegland.com.au/products/yellow-rapt-pill-hydrometer-thermometer-wifi-bluetooth) 比重计集成到 Home Assistant。

## 配置

要将 RAPT Bluetooth device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rapt_ble)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rapt_ble) 按钮。

- 搜索 **RAPT Bluetooth** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，RAPT Pill BLE 集成将自动发现设备。必须在 Settings - Telemetry method 中将 RAPT Pill 切换到蓝牙模式。详细说明请参阅[用户手册](https://cdn.shopify.com/s/files/1/0667/3019/7248/files/KL20596_-_RAPT_Pill_Hydrometer_and_Thermometer_Quick_Start_Guide.pdf)。

## 支持的设备

- [RAPT Pill Hydrometer & Thermometer](https://kegland.com.au/products/yellow-rapt-pill-hydrometer-thermometer-wifi-bluetooth)
