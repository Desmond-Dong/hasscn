---
title: Tile
ha_release: 0.58
ha_domain: tile
ha_integration_type: hub
ha_category:
  - Trackers
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@bachya'
ha_platforms:
  - binary_sensor
  - device_tracker
  - diagnostics
description: 关于如何在 Home Assistant 中使用 Tile 追踪设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Tile

**Tile** 集成 允许 Home Assistant 使用 [Tile® 蓝牙追踪器](https://www.thetileapp.com)。
官方 Tile 移动应用使用移动设备的蓝牙和 GPS 来完成对 Tile 设备的实际追踪。

## 配置

要将 Tile hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tile)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tile) 按钮。

- 搜索 **Tile** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
