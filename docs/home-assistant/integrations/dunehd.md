---
title: Dune HD
ha_release: 0.34
ha_domain: dunehd
ha_integration_type: device
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_config_flow: true
ha_platforms:
  - media_player
description: 将 Dune HD 媒体播放器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Dune HD

**Dune HD** 集成 允许你从 Home Assistant 控制 [Dune HD 媒体播放器](https://dune-hd.com/eng/products/full_hd_media_players)。支持基于 Dune 发布的官方 [IP 协议](https://dune-hd.com/support/ip_control/dune_ip_control_overview.txt)。

支持固件版本为 110127_2105_beta 或更高版本的设备。部分功能可能取决于协议的版本（音量 / 静音控制仅在版本 2 及更高版本中可用）。

## 配置

要将 Dune HD device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dunehd)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dunehd) 按钮。

- 搜索 **Dune HD** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
