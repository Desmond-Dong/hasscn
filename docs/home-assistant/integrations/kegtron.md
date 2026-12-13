---
title: Kegtron
ha_release: 2022.10
ha_domain: kegtron
ha_integration_type: device
ha_category:
  - Cooking
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@Ernst79'
ha_platforms:
  - sensor
description: 关于如何将 Kegtron Smart Keg Monitor（第一代）集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Kegtron

将 [Kegtron](https://kegtron.com/) Smart Keg Monitor（第一代）设备集成到 Home Assistant。

支持的设备：

- KT-100
- KT-200

## 配置

要将 Kegtron device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=kegtron)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=kegtron) 按钮。

- 搜索 **Kegtron** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

启用并正常使用 [Bluetooth](/home-assistant/integrations/bluetooth) 集成后，Kegtron 集成会自动发现设备。

该集成仅支持通过 Bluetooth LE 通信的第一代 Smart Keg Monitor 设备。
