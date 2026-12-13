---
title: LeaOne
ha_release: 2024.2
ha_domain: leaone
ha_integration_type: device
ha_category:
  - Health & wellbeing
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@bdraco'
ha_platforms:
  - sensor
description: 将 LeaOne 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LeaOne

将 LeaOne 健康设备集成到 Home Assistant 中。

LeoOne 以 Xiaogui 和 BAGAIL 品牌生产蓝牙体重秤和其他健康设备。

## 支持的设备

- 蓝牙体重秤 TZC4（公制）
- 蓝牙体重秤 TZC4（英制）
- 蓝牙体重秤 QJ-J（公制）

LeaOne 集成无法自动发现设备，因为 LeaOne 的蓝牙设计使用了非标准的发现机制。

## 配置

要将 LeaOne device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=leaone)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=leaone) 按钮。

- 搜索 **LeaOne** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
