---
title: Govee Bluetooth
ha_release: 2022.8
ha_domain: govee_ble
ha_integration_type: device
ha_category:
  - Sensors
  - Cooking
  - Buttons & remotes
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@bdraco'
ha_platforms:
  - binary_sensor
  - diagnostics
  - event
  - sensor
description: 将 Govee BLE 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Govee Bluetooth

将 [Govee](https://www.govee.com/) BLE 设备集成到 Home Assistant 中。

## 配置

要将 Govee Bluetooth device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=govee_ble)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=govee_ble) 按钮。

- 搜索 **Govee Bluetooth** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Govee BLE 集成将自动发现设备。

## 支持的设备

- H5051 湿度温度计
- H5052 湿度温度计
- H5071 湿度温度计
- H5072 湿度温度计
- H5074 湿度温度计（需要主动扫描）
- [H5075 蓝牙湿度温度计](https://us.govee.com/collections/thermo-hydrometer/products/govee-bluetooth-hygrometer-thermometer-h5075)（需要主动扫描）
- [H5100 湿度温度计](https://us.govee.com/collections/thermo-hydrometer/products/govee-h5100-mini-hygrometer-thermometer-sensors)
- H5101 湿度温度计
- H5102 湿度温度计
- H5103 湿度温度计
- [H5104 湿度温度计](https://us.govee.com/products/goveelife-bluetooth-hygrometer-thermometer-h5104-white)
- H5105 湿度温度计
- H5106 湿度温度计和空气质量监测仪
- H5108 湿度温度计
- H5110 湿度温度计
- H5112 冰箱温度湿度计 Pro
- H5121 运动传感器
- H5122 迷你按钮
- H5123 门窗传感器
- H5124 振动传感器
- H5125 双按钮开关
- H5126 六按钮开关
- H5127 存在传感器
- [H5129 湿度温度计](https://us.govee.com/products/wi-fi-temperature-humidity-sensor)（需要主动扫描）
- H5130 气压传感器
- H5140 湿度温度计和 CO2 监测仪
- [H5177/5178 蓝牙温湿度计](https://us.govee.com/collections/thermo-hydrometer/products/bluetooth-thermo-hygrometer)
- H5174 湿度温度计
- [H5179 湿度温度计](https://us.govee.com/products/wi-fi-temperature-humidity-sensor)
- H5191 蓝牙无线肉类温度计
- 5055 肉类温度计
- 5181 肉类温度计
- 5182 肉类温度计
- 5183 肉类温度计
- 5184 肉类温度计
- 5185 肉类温度计
- 5198 肉类温度计
