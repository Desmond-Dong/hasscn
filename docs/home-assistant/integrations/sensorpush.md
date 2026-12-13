---
title: SensorPush
ha_release: 2022.8
ha_domain: sensorpush
ha_integration_type: device
ha_category:
  - Temperature & humidity
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@bdraco'
ha_platforms:
  - sensor
description: 如何将 SensorPush 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SensorPush

将 [SensorPush](https://www.sensorpush.com/) 设备集成到 Home Assistant。

## 需要激活

在您使用 iOS 或 Android 上的 SensorPush 应用程序激活设备之前，传感器实体（温度、湿度、大气压）将无法在 Home Assistant 中使用。

## 支持的设备

- [HT1 Temperature and Humidity Smart Sensor](https://www.sensorpush.com/products/p/ht1)
- [HT.w Water-Resistant Temperature / Humidity Smart Sensor](https://www.sensorpush.com/products/p/ht-w)
- [HTP.xw Extreme Accuracy Water-Resistant Temperature / Humidity / Barometric Pressure Smart Sensor](https://www.sensorpush.com/products/p/htp-xw)

一旦[蓝牙](/home-assistant/integrations/bluetooth)集成启用并正常工作，SensorPush 集成将自动发现设备。

## 配置

要将 SensorPush device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sensorpush)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sensorpush) 按钮。

- 搜索 **SensorPush** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
