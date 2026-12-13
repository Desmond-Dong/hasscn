---
title: Aurora ABB PowerOne Solar PV
ha_release: 0.96
ha_domain: aurora_abb_powerone
ha_integration_type: device
ha_category:
  - Solar & batteries
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@davet2001'
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中集成 Aurora ABB PowerOne 太阳能逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Aurora ABB PowerOne Solar PV

此 集成 实现了与 PVI-3.0/3.6/4.2-TL-OUTD ABB 系列太阳能逆变器的直接 RS485 连接，也可能适用于其他型号。
该逆变器此前由 PowerOne 制造，后来被 ABB 收购。

Python 库支持通过 TCP/IP 方式与逆变器通信，但此集成中的实现并不支持该方式。

此集成会将逆变器创建为一个设备（device），包含三个传感器，分别报告以瓦特为单位的实时输出功率、以千瓦时为单位的发电量以及设备温度。

请注意，光伏逆变器在黑暗中无法响应通信，
因此传感器在夜间会显示“不可用”。

RS485 连接可以使用低成本的 USB-RS485 转换器来实现。它可以通过两线接口工作，但使用带有独立接地参考的接口可能更可靠。

## 配置

要将 Aurora ABB PowerOne Solar PV device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aurora_abb_powerone)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aurora_abb_powerone) 按钮。

- 搜索 **Aurora ABB PowerOne Solar PV** 并选择它。
- 按照屏幕上的说明完成设置。

</details>


首次设置时，逆变器需要处于开启状态（即白天）并正确连接。通常只需选择正确的串口并保留默认地址 `2` 即可。
