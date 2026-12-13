---
title: YoLink
ha_release: 2022.6
ha_domain: yolink
ha_integration_type: hub
ha_category:
  - Smart home hubs
ha_iot_class: Cloud Push
ha_config_flow: true
ha_codeowners:
  - '@matrixd2'
ha_platforms:
  - binary_sensor
  - climate
  - cover
  - diagnostics
  - light
  - lock
  - number
  - select
  - sensor
  - siren
  - switch
  - valve
description: 将 YoLink 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# YoLink

将 [YoLink](https://www.yosmart.com/) 设备集成到 Home Assistant。

## 配置

要将 YoLink hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=yolink)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=yolink) 按钮。

- 搜索 **YoLink** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

<details>
<summary>使用自定义应用凭据</summary>

Home Assistant 将使用 Nabu Casa 提供的账号关联功能与 YoLink 进行身份验证，该服务免费提供，且不需要 Nabu Casa 订阅。因此不需要执行以下步骤。
如果您想使用单独的凭据，请联系 <service@yosmart.com> 获取 `client_id` 和 `client_secret`。然后您可以通过应用凭据添加您的凭据。设置 > 设备与服务 > 点击菜单（屏幕右上角的三个点），然后选择**应用凭据**。在弹出的窗口中输入您的凭据。

</details>

## 支持的设备列表

该集成已针对以下 YoLink 设备进行测试和验证：

- YS1604-UC (SpeakerHub)
- YS3604-UC (YoLink KeyFob)
- YS3614-UC (Mini FlexFob)
- YS4002-UC (YoLink Thermostat)
- YS4003-UC (YoLink Thermostat Heatpump)
- YS4004-UC (YoLink Thermostat 2)
- YS4906-UC + YS7706-UC (Garage Door Kit 1)
- YS4908-UC + YS7706-UC (Garage Door Kit 2 (Finger))
- YS4909-UC (Water Valve Controller)
- YS5001-UC (X3 Water Valve Controller)
- YS5002-UC (YoLink Motorized Ball Valve)
- YS5003-UC (Water Valve Controller 2)
- YS5006-UC (FlowSmart Control)
- YS5007-UC (FlowSmart Meter)
- YS5008-UC (FlowSmart All-in-One)
- YS5705-UC (In-Wall Switch)
- YS5706-UC (YoLink Relay)
- YS5707-UC (Dimmer Switch)
- YS5708-UC (In-Wall Switch 2)
- YS6602-UC (YoLink Energy Plug)
- YS6604-UC (YoLink Plug Mini)
- YS6704-UC (In-wall Outlet)
- YS6801-UC (Smart Power Strip)
- YS6802-UC (Smart Outdoor Power Strip)
- YS6803-UC (Outdoor Energy Plug)
- YS7103-UC (Siren Alarm)
- YS7104-UC (Outdoor Alarm Controller)
- YS7105-UC (X3 Outdoor Alarm Controller)
- YS7106-UC (Power Fail Alarm)
- YS7107-UC (Outdoor Alarm Controller 2)
- YS7201-UC (Vibration Sensor)
- YS7606-UC (YoLink Smart Lock M1)
- YS7607-UC (YoLink Smart Lock M2)
- YS7616-UC (YoLink Smart Lock)
- YS7617-UC (YoLink Smart Lock)
- YS7618-UC (YoLink Smart Lock)
- YS7704-UC (Door Sensor)
- YS7706-UC (Garage Door Sensor)
- YS7707-UC (Contact Sensor)
- YS7804-UC (Motion Sensor)
- YS7805-UC (Outdoor Motion Sensor)
- YS7903-UC (Water Leak Sensor)
- YS7904-UC (Water Leak Sensor 2)
- YS7905-UC (WaterDepthSensor)
- YS7906-UC (Water Leak Sensor 4)
- YS7916-UC (Water Leak Sensor 4 MoveAlert)
- YS7A01-UC (Smart Smoke/CO Alarm)
- YS8003-UC (Temperature Humidity Sensor)
- YS8004-UC (Weatherproof Temperature Sensor)
- YS8005-UC (Weatherproof Temperature & Humidity Sensor)
- YS8006-UC (X3 Temperature & Humidity Sensor)
- YS8007-UC (Thermometer Hygrometer)
- YS8008-UC (Floating Thermometer)
- YS8013-UC (Thermometer Hygrometer)
- YS8014-UC (X3 Outdoor Temperature Sensor)
- YS8015-UC (X3 Outdoor Temperature & Humidity Sensor)
- YS8017-UC (Thermometer)
- YS8023-UC (Hygrometer Thermometer)
- YS4102-UC (Sprinkler)
- YS4103-UC (Sprinkler Timer)
- YS7914-UC (Leak Sensor)

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 社区说明

1. 该集成通过 8003 端口连接到 YoLink 云端 MQTT 服务器以接收设备更新。这是一个出站连接，因此您无需打开或转发任何端口。如果您的防火墙阻止了来自 Home Assistant 的出站流量，请允许在 8003 端口上进行出站连接。
2. 如果您使用网络代理（例如 VPN），该集成可能无法更新设备状态。请关闭 VPN。
3. 请不要使用 UAC 作为 Home Assistant YoLink 集成的凭据。
