---
title: SwitchBot Cloud
ha_release: 2023.10
ha_domain: switchbot_cloud
ha_integration_type: hub
ha_category:
  - Sensors
  - Blinds & curtains
  - Plugs & switches
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@SeraphicRav'
  - '@laurence-presland'
  - '@Gigatrappeur'
  - '@XiaoLing-git'
ha_platforms:
  - binary_sensor
  - button
  - climate
  - cover
  - diagnostics
  - fan
  - humidifier
  - image
  - light
  - lock
  - select
  - sensor
  - switch
  - vacuum
description: 设置 SwitchBot 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SwitchBot Cloud

**SwitchBot Cloud** 集成 集成允许您控制通过 SwitchBot Hub 连接的 SwitchBot [设备](https://www.switch-bot.com/)。

## 前提条件

要使用此集成，您至少需要一个 SwitchBot Hub 和一个 SwitchBot 账户，以便从 SwitchBot 手机应用的 **Profiles** > **Preferences** > **About** > **Developer Options** 中获取 token 和 secret key。如果您没有看到开发者选项，请连续点击版本号 10 次。另请参阅 [SwitchBot 的博客](https://blog.switch-bot.com/switchbot-x-home-assistant-the-official-setup-tips-guide-you-asked-for-3/#cloud-integration)，了解更多与应用相关的信息。

在 SwitchBot 应用中配置的设备名称会被同步到 Home Assistant 中。

## 配置

要将 SwitchBot Cloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=switchbot_cloud)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=switchbot_cloud) 按钮。

- 搜索 **SwitchBot Cloud** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的设备

### 插头和开关

- [Bot (WoHand)](https://switch-bot.com/pages/switchbot-bot)
- [Relay Switch 2PM](https://www.switch-bot.com/products/switchbot-relay-switch-2pm)
- [Relay Switch 1](https://www.switch-bot.com/products/switchbot-relay-switch-1)
- [Relay Switch 1PM](https://www.switch-bot.com/products/switchbot-relay-switch-1pm)
- [Plug Mini (WoPlug)](https://www.switch-bot.com/products/switchbot-plug-mini)
- [Plug Mini (HomeKit Enabled)](https://www.switch-bot.com/products/switchbot-plug-mini-homekit-enabled)
- [Plug Mini (EU)](https://www.switch-bot.com/products/switchbot-plug-mini-eu)
- Plug（仅 Wi-Fi，仅在日本发售）

### 窗帘

- [Curtain (WoCurtain)](https://switch-bot.com/pages/switchbot-curtain)（版本 1 和 2）
- [Curtain 3 (WoCtn3)](https://switch-bot.com/pages/switchbot-curtain-3)
- Curtain 4
- [Blind Tilt (WoBlindTilt)](https://switch-bot.com/pages/switchbot-blind-tilt)
- [Roller Shade](https://www.switch-bot.com/products/switchbot-roller-shade)
- [Garage Door Opener](https://www.switch-bot.com/products/switchbot-garage-door-opener)

### 灯光

- [LED Strip Light 3](https://www.switch-bot.com/products/switchbot-led-strip-light-3)
- [Floor Lamp](https://www.switch-bot.com/products/switchbot-floor-lamp)
- [Color Bulb (WoBulb)](https://switch-bot.com/pages/switchbot-color-bulb)
- [Light Strip (WoStrip)](https://www.switchbot.jp/products/switchbot-strip-light)
- [RGBICWW Floor Lamp](https://www.switch-bot.com/products/switchbot-rgbicww-floor-lamp)
- [RGBICWW Strip Light](https://www.switch-bot.com/products/switchbot-rgbicww-strip-light)
- [Ceiling Light / Ceiling Light Pro](https://www.switchbot.jp/pages/switchbot-ceiling-light)（仅限日本）
- [RGBIC Neon Rope Light](https://www.switch-bot.com/products/switchbot-rgbic-neon-rope-light)
- [RGBIC Neon Wire Rope Light](https://www.switch-bot.com/products/switchbot-rgbic-neon-wire-rope-light)
- [Candle Warmer Lamp](https://www.switch-bot.com/products/switchbot-candle-warmer-lamp)
- Permanent Outdoor Lights

### 门锁

- [Lock (WoLock)](https://switch-bot.com/pages/switchbot-lock)
- [Lock Pro (WoLockPro)](https://www.switch-bot.com/pages/switchbot-lock-pro)
- Lock Pro Wifi
- Lock Lite
- [Lock Ultra](https://www.switch-bot.com/products/switchbot-lock-ultra)
- [Lock Ultra Max](https://www.switch-bot.com/products/switchbot-lock-ultra-max)
- [Lock Vision](https://www.switch-bot.com/products/switchbot-lock-ultra-vision-combo)
- [Lock Vision Pro](https://www.switch-bot.com/products/switchbot-lock-ultra-vision-pro-combo)

### 传感器

- [Meter](https://switch-bot.com/pages/switchbot-meter)
- [Meter Plus](https://switch-bot.com/pages/switchbot-meter-plus)
- [Indoor/Outdoor Meter (WoIOSensorTH)](https://switch-bot.com/pages/switchbot-indoor-outdoor-thermo-hygrometer)
- [Meter Pro](https://www.switch-bot.com/products/switchbot-meter-pro)
- [Meter Pro CO2 Monitor](https://www.switch-bot.com/products/switchbot-meter-pro-co2-monitor)
- [Contact Sensor](https://www.switch-bot.com/products/contact-sensor)
- [Motion Sensor](https://www.switch-bot.com/products/motion-sensor)
- [Water Leak Detector](https://www.switch-bot.com/products/switchbot-water-leak-detector)
- [Climate Panel](https://www.switch-bot.com/products/switchbot-home-climate-panel)
- [Presence Sensor](https://www.switch-bot.com/products/switchbot-presence-sensor)
- Weather Station

### Hub

- [Hub 2 (WoHub2)](https://switch-bot.com/pages/switchbot-hub-2)（目前仅支持读取传感器数据，尚不支持设备控制）
- [Hub 3](https://www.switch-bot.com/products/switchbot-hub-3)（目前仅支持读取传感器数据，尚不支持设备控制）
- 通过不同 Hub 暴露的红外家电：
  - 除 *Others* 外的所有家电类型均支持开/关
  - *Air Conditioner* 支持更改温度和模式

### 加湿器

- [Humidifier (WoHumi)](https://www.switchbot.jp/products/switchbot-smart-humidifier)
- [Evaporative Humidifier](https://www.switch-bot.com/products/switchbot-evaporative-humidifier-auto-refill)

### 吸尘器

- [K10+](https://www.switch-bot.com/products/switchbot-mini-robot-vacuum-k10)
- [K10+ Pro](https://www.switch-bot.com/products/switchbot-mini-robot-vacuum-k10-pro)
- [K10+ Pro Combo](https://www.switch-bot.com/products/switchbot-k10-pro-combo)
- [K11+](https://www.switch-bot.com/products/switchbot-robot-vacuum-k11)
- [K20+ Pro](https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner-k20-pro)
- [S20](https://www.switch-bot.com/products/switchbot-floor-cleaning-robot-s20)
- [S10](https://www.switch-bot.com/products/switchbot-floor-cleaning-robot-s10)
- [S1](https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner?&variant=41850919420079)
- [S1 Plus](https://www.switchbot.jp/products/switchbot-robot-vacuum-cleaner)

### 风扇

- [Circulator Fan](https://www.switch-bot.com/products/switchbot-battery-circulator-fan)
- Battery Circulator Fan
- Battery Circulator Fan 2 Pro
- [Standing Fan](https://www.switch-bot.com/products/switchbot-standing-circulator-fan)
- [Air Purifier](https://www.switch-bot.com/products/switchbot-air-purifier)
- [Air Purifier Table](https://www.switch-bot.com/products/switchbot-air-purifier-table)

### 水暖设备

- [Smart Radiator Thermostat](https://www.switch-bot.com/products/switchbot-smart-radiator-thermostat)

### 图像

- [AI Art Frame](https://www.switch-bot.com/products/switchbot-ai-art-frame)

## 支持的功能

### 插头和开关

#### Bot

功能：
- 在 `switchMode` 和 `customizeMode` 下作为开关（Switch），在 `pressMode` 下作为按钮（Button）
- 打开或关闭
- 按下
- 获取电池电量

#### Plug Mini

功能：
- 打开或关闭
- 获取功耗读数

#### Relay Switch 2PM

功能：
显示为两个开关，各自具有以下属性或动作：
- 打开或关闭
- 获取功率
- 获取电压
- 获取电流
- 获取每日用电量或功耗

#### Relay Switch 1

功能：
- 打开或关闭

#### Relay Switch 1PM

功能：
- 打开或关闭
- 获取功率
- 获取电压
- 获取电流

#### Plug

功能：
- 打开或关闭

### 窗帘

#### Curtain

功能：
- 打开/关闭/暂停
- 设置位置
- 获取位置
- 获取电池电量
- 获取校准状态

#### Curtain 3

功能：
- 打开/关闭/暂停
- 设置位置
- 获取位置
- 获取电池电量
- 获取校准状态

#### Curtain 4

功能：
- 打开/关闭/暂停
- 设置位置
- 获取位置
- 获取电池电量
- 获取校准状态

#### Blind Tilt

功能：
- 向上关闭/向下关闭
- 设置位置
- 获取位置
- 获取电池电量
- 获取校准状态

#### Roller Shade

功能：
- 打开/关闭
- 设置位置
- 获取位置
- 获取电池电量
- 获取校准状态

#### Garage Door Opener

功能：
- 打开/关闭
- 设置位置
- 获取位置
- 获取校准状态

### 传感器

#### Meter

功能：
- 获取温度
- 获取湿度
- 获取电池电量

#### Meter Plus

功能：
- 获取温度
- 获取湿度
- 获取电池电量

#### Indoor/Outdoor Meter

功能：
- 获取温度
- 获取湿度
- 获取电池电量

#### Meter Pro

功能：
- 获取温度
- 获取湿度
- 获取电池电量

#### Meter Pro CO2 Monitor

功能：
- 获取温度
- 获取湿度
- 获取二氧化碳
- 获取电池电量

#### Contact Sensor

功能：
- 获取移动侦测状态
- 获取光照状态
- 获取开合状态
- 获取电池电量

#### Motion Sensor

功能：
- 获取移动侦测状态
- 获取电池电量

#### Presence Sensor

功能：
- 获取移动侦测状态
- 获取光照强度
- 获取电池电量

#### Water Leak Detector

功能：
- 获取漏水状态
- 获取电池电量

#### Climate Panel

功能：
- 获取温度
- 获取湿度
- 获取电池电量
- 光照检测
- 移动检测

#### Weather Station

功能：
- 获取温度
- 获取湿度
- 获取电池电量

### 灯光

#### LED Strip Light 3

功能：
- 打开或关闭
- 调节亮度
- 调节色温
- 调节颜色

#### Floor Lamp

功能：
- 打开或关闭
- 调节亮度
- 调节色温
- 调节颜色

#### Color Bulb

功能：
- 打开或关闭
- 调节亮度
- 调节色温
- 调节颜色

#### LED Strip Light

功能：
- 打开或关闭
- 调节亮度
- 调节颜色

#### Ceiling Light / Ceiling Light Pro

功能：
- 打开或关闭
- 调节亮度
- 调节色温

#### RGBICWW Floor Lamp / RGBICWW Strip Light

功能：
- 打开或关闭
- 调节亮度
- 调节颜色
- 调节色温

#### RGBIC Neon Rope Light / RGBIC Neon Wire Rope Light

功能：
- 打开或关闭
- 调节亮度
- 调节颜色

#### Candle Warmer Lamp

功能：
- 打开或关闭
- 调节亮度

#### Permanent Outdoor Lights

功能：
- 打开或关闭
- 调节亮度
- 调节色温
- 调节颜色

### 门锁

#### Lock

功能：
- 上锁或解锁
- 打开或关闭状态
- 校准状态
- 获取电池电量

#### Lock Pro

功能：
- 上锁或解锁
- 打开或关闭状态
- 校准状态
- 获取电池电量

### Hub

部分 Hub 可以在读取传感器数据的同时充当网桥。Hub 2 通过传感器线缆显示温度和湿度。即使没有数字显示屏，Hub Mini Matter Enabled 也可以从传感器线缆读取数据。

#### Hub 2

功能：
- 获取温度
- 获取湿度

#### Hub 3

功能：
- 获取移动侦测状态
- 获取温度
- 获取湿度
- 获取光照强度

### 加湿器

为 Humidifier 和 Evaporative Humidifier 添加了加湿器实体。

#### Humidifier

功能：

- 打开
- 关闭
- 设置模式
- 设置湿度

#### Evaporative Humidifier

注意：除非绑定了温湿度传感器，否则并非所有模式都受支持。

功能：

- 打开
- 关闭
- 设置模式
- 设置湿度

### 风扇

#### Battery Circulator Fan / Circulator Fan / Standing Fan / Battery Circulator Fan 2 Pro

功能：
- 打开
- 关闭
- 设置风速，仅适用于 [direct mode]
- 设置模式
- 获取电池电量，仅适用于 [Battery Circulator Fan / Standing Fan / Battery Circulator Fan 2 Pro]
- 设置夜灯，仅适用于 [Battery Circulator Fan / Standing Fan / Battery Circulator Fan 2 Pro]

#### Air Purifier

功能：
- 获取状态
- 打开
- 关闭
- 设置模式

#### Air Purifier Table

功能：
- 获取状态
- 打开
- 关闭
- 设置模式

### 吸尘器

为 K10+、K10+ Pro、K10+ Pro Combo、K11+、K20+ Pro、S10、S20 添加了吸尘器实体。

功能：
- 获取状态
- 开始/清扫
- 暂停
- 设置清扫模式
- 返回基站
- 获取电池电量

### 水暖设备

#### Smart Radiator Thermostat

功能：
- 打开
- 关闭
- 设置温度
- 获取温度
- 设置模式
- 获取电池电量

### 图像

#### AI Art Frame

功能：
- 获取电池电量
- 切换图片
- 显示当前图片
- 使用 [Upload AI Art Frame image](/home-assistant/actions/switchbot_cloud.upload_art_frame_image/) 动作从网络地址上传新图片

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 重要注意事项

:::note
每个传感器每 10 分钟（600 秒）会向 SwitchBot Cloud API 请求一次状态更新。SwitchBot Cloud API 将用户限制为每天 10,000 次请求。
:::

:::warning
对于红外家电，状态是根据 Home Assistant 中之前的命令推断出来的，如果您使用其他方式控制设备，该状态可能与实际情况不符。
:::

## Webhook 支持

SwitchBot 的云服务通过 webhook 将状态更新推送到 Home Assistant。吸尘器以及漏水、门窗、移动和人体存在传感器就是通过这种方式接收状态更新的。为了让 SwitchBot 的云服务能够发送此 webhook，您的 Home Assistant 实例必须可以从互联网访问，这需要满足以下条件之一：

- 一个可公开访问的 [`external_url`](/home-assistant/integrations/homeassistant/)，或者
- [Home Assistant Link](/home-assistant/integrations/cloud/) 订阅，在这种情况下，webhook 会通过 cloudhook 自动发送。

如果本地安装两者都不具备，SwitchBot 的云服务将无法发送 webhook，这些设备也不会收到更新。

:::warning
SwitchBot 的云服务似乎只接受一个 webhook URL。因此，如果您希望多个应用都收到通知，则需要使用“代理”将消息重新分发给其他应用。
:::
