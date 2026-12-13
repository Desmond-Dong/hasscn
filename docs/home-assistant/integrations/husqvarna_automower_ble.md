---
title: Husqvarna Automower BLE
ha_release: 2024.11
ha_domain: husqvarna_automower_ble
ha_integration_type: device
ha_category:
  - Garden & plants
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@alistair23'
ha_platforms:
  - lawn_mower
  - sensor
description: 将 Husqvarna Automower BLE 割草机器人集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Husqvarna Automower BLE

**Husqvarna Automower BLE** 集成 通过本地蓝牙连接提供与 Husqvarna Automower 割草机器人的连接。这使得无需任何账户、云端或网络连接即可连接和控制 Automower。

该集成基于 [AutoMower-BLE](https://github.com/alistair23/AutoMower-BLE)，这是一个非官方的、通过逆向工程实现的 Husqvarna Automower Connect BLE 库。

### 前提条件

1. 设置一个[蓝牙控制器](/home-assistant/integrations/bluetooth/)。ESPHome 蓝牙代理效果很好，并且可以将设备放置在割草机器人附近。
2. 在割草机器人上进入配对模式。不同型号的操作方式不同。例如，对于 305，割草机器人会在开机后的前 3 分钟内进入配对模式。请确保在添加集成时割草机器人处于配对模式。每个 BLE 控制器只需执行一次此操作（因此更换 ESPHome 设备将需要重新修复）。
3. 手动将集成添加到 Home Assistant 时，您需要输入割草机器人的 BLE Mac 地址。您可以在 ESPHome 日志中、Android 手机上或通过其他方式找到它。

配对可能需要尝试几次。即使使用官方 Android 应用程序，第一次配对成功也可能比较困难。如果遇到问题，请重启割草机器人并重试。割草机器人必须完成配对（而不仅仅是连接）才能正常工作。

## 配置

要将 Husqvarna Automower BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=husqvarna_automower_ble)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=husqvarna_automower_ble) 按钮。

- 搜索 **Husqvarna Automower BLE** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
