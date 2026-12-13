---
title: Mopeka
ha_release: 2023.2
ha_domain: mopeka
ha_integration_type: device
ha_category:
  - Energy
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@bdraco'
ha_platforms:
  - sensor
description: 将 Mopeka 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Mopeka

将 [Mopeka](https://www.mopekaiot.com/) 设备集成到 Home Assistant。

## 配置

要将 Mopeka device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mopeka)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mopeka) 按钮。

- 搜索 **Mopeka** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

一旦 [蓝牙](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Mopeka 集成将自动发现设备。

在设置或更改设备选项时，可以选择介质（medium），即传感器所测量的物质，例如丙烷。传感器需要使用介质类型来调整超声波传感器计算中使用的系数。

## 支持的介质

- 丙烷（默认）
- 空气（用于如水箱等非加压的顶部向下传感器）
- 淡水（用于底部向上传感器）
- 废水
- 活水舱
- 黑水
- 原水
- 汽油
- 柴油
- LNG（液化天然气）
- 油
- 液压油

## 支持的设备

- [Pro Plus](https://www.mopekaiot.com/product/mopeka-pro-plus-sensor) (M1015)
- [Pro Check](https://www.mopekaiot.com/product/mopeka-pro-check-sensor-aluminum-lpg-cylinders-w-collar) (M1017)
- Pro-200
- Pro-200B
- [Pro H2O](https://www.mopekaiot.com/product/mopeka-pro-check-water-sensor-bottom-mount-w-collar)
- [Lippert BottleCheck](https://store.lci1.com/lippert-propane-tank-sensor-2021130655)
- [TD40](https://www.mopekaiot.com/product/mopeka-td40)
- TD200
- [Pro Check Universal](https://www.mopekaiot.com/procheckuniversal)
