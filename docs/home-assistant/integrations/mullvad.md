---
title: Mullvad VPN
ha_release: 2021.3
ha_domain: mullvad
ha_integration_type: service
ha_category:
  - Routers & network
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@meichthys'
ha_platforms:
  - binary_sensor
description: 将 Mullvad VPN API 数据集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Mullvad VPN

**Mullvad VPN** 集成 集成使用 [Mullvad](https://mullvad.net/) VPN API 来检测您的 Home Assistant 实例是否已连接到 Mullvad VPN 服务。

![](/home-assistant/images/screenshots/mullvad_vpn_sample_sensor_connected.png)

## 配置

要将 Mullvad VPN service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mullvad)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mullvad) 按钮。

- 搜索 **Mullvad VPN** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
