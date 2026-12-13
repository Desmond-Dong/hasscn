---
title: Raspberry Pi Power Supply Checker
ha_release: 0.116
ha_domain: rpi_power
ha_category:
  - Boards & hardware interfaces
  - Monitoring
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@shenxn'
  - '@swetoast'
ha_platforms:
  - binary_sensor
description: 关于如何在 Home Assistant 中集成 Raspberry Pi Power Supply Checker 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Raspberry Pi Power Supply Checker

**Raspberry Pi Power Supply Checker** 集成 集成（integration）可让您检测运行 Home Assistant 的 Raspberry Pi 上的[电源问题](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#power-supply-warnings)。

:::note
此集成只能监测 Home Assistant 所运行的那台 Raspberry Pi。它无法通过网络监测远程的 Raspberry Pi。

如果您有多台 Raspberry Pi，并且在其中一台上运行 Home Assistant，此集成只会检查安装了 Home Assistant 的那台 Pi 的电源状态。
:::

## 配置

要将 Raspberry Pi Power Supply Checker integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rpi_power)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rpi_power) 按钮。

- 搜索 **Raspberry Pi Power Supply Checker** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的功能

此集成与内核的电源管理系统交互，以检测 Raspberry Pi 是否获得了足够的电力。它会创建一个二进制传感器（binary sensor），用于指示您的电源是否充足（正常状态），或者是否存在电压问题（问题状态）。

如果检测到问题，请考虑升级为质量更高的电源，以便为您的 Raspberry Pi 型号提供稳定 5V 电压和足够的电流。
