---
title: LED BLE
ha_release: 2022.9
ha_domain: led_ble
ha_integration_type: device
ha_category:
  - LED strips & controllers
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@bdraco'
ha_platforms:
  - light
description: 如何将 LED BLE 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LED BLE

将多个品牌的蓝牙低功耗（Bluetooth Low Energy）LED 设备集成到 Home Assistant 中。

## 配置

要将 LED BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=led_ble)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=led_ble) 按钮。

- 搜索 **LED BLE** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

此集成适用于以下列名称标识的设备：

- LEDnet（LEDnetWF 型号除外）
- BLE-LED
- LEDBLE
- Triones
- LEDBlue
- Dream
- QHM
- AP

这些设备曾以许多品牌销售，包括：

- ALED
- AVERYSHOP
- BLE-LED
- EPBOWPT
- HaoDeng（部分型号）
- Happy Lighting
- hun hun
- ILC
- LEDBlue
- LED BLE
- Magic Blue
- MCWOFI
- PHOPOLLO
- RESHAKE
- REYSURPIUS
- SUPERNIGHT
- Triones
- [Zengge](http://www.zengge.com/sy)
- YONEDA
- Zerproc
