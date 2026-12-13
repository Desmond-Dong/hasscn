---
title: LD2410 BLE
ha_release: 2023.2
ha_domain: ld2410_ble
ha_integration_type: device
ha_category:
  - Motion & presence
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@930913'
ha_platforms:
  - binary_sensor
  - sensor
description: 将 LD2410 BLE 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LD2410 BLE

将 [Hi-Link](http://www.hlktech.net/) 的 LD2410 BLE 传感器集成到 Home Assistant 中。

## 配置

要将 LD2410 BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ld2410_ble)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ld2410_ble) 按钮。

- 搜索 **LD2410 BLE** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

目前，您可以通过 USB 配置移动/静态触发器的设置，或通过蓝牙使用[桌面软件](https://drive.google.com/drive/folders/1p4dhbEJA3YubyIjIIC7wwVsSo8x29Fq-?usp=sharing)进行配置。请在 [Google Play](https://play.google.com/store/apps/details?id=com.hlk.hlkradartool) 或 [App Store](https://apps.apple.com/app/id1638651152) 下载 HLKRadarTool。

（如果您重新配置了默认密码或门限数量，此集成可能无法正常工作。）

## 提供的传感器

提供以下传感器：

- 检测到移动
- 检测到占用
- 移动目标距离与能量*
- 静态目标距离与能量*
- 探测距离*
- 移动/静态门限数量
- 门限 0-8 的移动能量*
- 门限 0-8 的静态能量*

\* 表示该实体（entity）默认隐藏，但可以在用户界面中启用。

## 购买

:::note
该开发板有多个类似的版本。请务必购买 LD2410B 或 LD2410C 版本，因为它们带有蓝牙并且经过测试。C 版本采用 2.54mm 间距的排针，适用于 Arduino 类设备，而 B 版本采用半间距排针。
:::

您可以在 [AliExpress](https://www.aliexpress.com/item/1005004351593073.html) 上购买裸板或开发套件形式的该模块。
