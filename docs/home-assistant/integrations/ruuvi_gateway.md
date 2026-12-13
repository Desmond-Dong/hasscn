---
title: Ruuvi Gateway
ha_release: 2023.2
ha_domain: ruuvi_gateway
ha_integration_type: device
ha_category:
  - Sensors
  - Wireless protocols
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@akx'
description: 支持将 Ruuvi Gateway 设备作为 BLE 远程扫描器使用。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Ruuvi Gateway

将 [Ruuvi Gateway](https://ruuvi.com/gateway/) 设备集成为通过轮询方式的 BLE 远程扫描器[经由 `/history` 端点][poll]。

## 设置

请确保在 Ruuvi Gateway 设备上[启用 Bearer Token 身份验证][poll]（并记下该令牌）。

您可能还希望扫描_所有_ BLE 信标（而不仅仅是 RuuviTag）；请务必在 Cloud Options 设置页面中选择“Use Ruuvi Cloud or/and a custom server and configure more settings”选项，并在进入“Bluetooth Scanning”页面时，选择“All (including third party beacons)”。

## 配置

要将 Ruuvi Gateway device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ruuvi_gateway)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ruuvi_gateway) 按钮。

- 搜索 **Ruuvi Gateway** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

[poll]: https://docs.ruuvi.com/gw-examples/polling-mode
