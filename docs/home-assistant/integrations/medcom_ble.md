---
title: Medcom Bluetooth
ha_release: 2023.10
ha_domain: medcom_ble
ha_integration_type: device
ha_category:
  - Sensors
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@elafargue'
ha_platforms:
  - sensor
description: 集成 International Medcom 辐射监测仪 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Medcom Bluetooth

将 International Medcom 支持蓝牙的辐射监测仪集成到 Home Assistant 中。

[International Medcom](https://medcom.com/) 是一家美国公司，生产用于专业环境、家庭和办公室以及全球社区项目的辐射检测仪器。

此集成通过低功耗蓝牙（Bluetooth low-energy）接口支持 Medcom [Inspector BLE](https://medcom.com/product/inspector-ble/)。

## 配置

要将 Medcom Bluetooth device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=medcom_ble)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=medcom_ble) 按钮。

- 搜索 **Medcom Bluetooth** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

在 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作后，Medcom 蓝牙集成将自动发现设备。它会使用每台检测到的 Inspector 的蓝牙 MAC 地址作为序列号进行列出。

为了减轻 Home Assistant 端蓝牙射频的负载，该集成每 5 分钟才轮询一次读数，这对于持续的后台监测来说应该足够了。Inspector BLE 的电池在连续使用的情况下应能维持数月才需要更换。

## 支持的设备

- Medcom Inspector BLE

## 传感器

此集成为每台检测到的 Inspector BLE 设备添加一个每分钟计数（"CPM"）传感器。如果需要，请参阅 Inspector BLE 手册了解如何将此 CPM 读数转换为其他单位，这可以通过自定义[模板传感器](/home-assistant/integrations/template)来实现。
