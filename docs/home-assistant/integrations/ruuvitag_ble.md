---
title: Ruuvi BLE
ha_release: 2022.12
ha_domain: ruuvitag_ble
ha_integration_type: device
ha_category:
  - Temperature & humidity
  - Air quality
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@akx'
ha_platforms:
  - sensor
description: 将 Ruuvi BLE 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Ruuvi BLE

将 [Ruuvi](https://ruuvi.com/) 的 RuuviTag 和 Ruuvi Air BLE 设备集成到 Home Assistant 中。

## 配置

要将 Ruuvi BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ruuvitag_ble)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ruuvitag_ble) 按钮。

- 搜索 **Ruuvi BLE** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Ruuvi BLE 集成将自动发现受支持的设备。

如果您的 Ruuvi 设备未被发现，请确保将其更新到[最新固件](https://ruuvi.com/software-update/)。

## 受支持的设备

- [RuuviTag](https://ruuvi.com/ruuvitag/) - 环境传感器标签
- [RuuviTag Pro](https://ruuvi.com/ruuvitag-pro/) - 重型环境传感器标签
- [Ruuvi Air](https://ruuvi.com/air/) - 空气质量监测仪（自 Home Assistant 2025.11 起）
