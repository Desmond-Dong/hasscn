---
title: Wiffi
ha_release: 0.110
ha_domain: wiffi
ha_integration_type: hub
ha_category:
  - Sensors
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@mampfes'
ha_platforms:
  - binary_sensor
  - sensor
description: 支持来自 stall.biz 的 WIFFI 设备，例如 Weatherman、Rainyman 等。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Wiffi

这个 **Wiffi** 集成 允许你将 [STALL WIFFI](https://stall.biz) 设备直接连接到 Home Assistant。

## 配置

要将 Wiffi hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wiffi)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wiffi) 按钮。

- 搜索 **Wiffi** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 配置 WIFFI 设备

1. 将 "CCU-IP Adresse myCCUIP" 设置为 Home Assistant 的 IP 地址。
2. 使用参数 "send_json" 将 JSON 电报的端口设置为已配置的服务器端口。

Home Assistant 将在配置的端口上打开一个 TCP 服务器套接字，并监听来自 STALL WIFFI 设备的传入电报。新设备的实体（entity）将被自动添加。
