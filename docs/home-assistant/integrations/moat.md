---
title: Moat
ha_release: 2022.8
ha_domain: moat
ha_integration_type: device
ha_category:
  - Temperature & humidity
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@bdraco'
ha_platforms:
  - sensor
description: 关于如何将 Moat 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Moat

将 [Moat](https://moat-tech.com/) 设备集成到 Home Assistant。

## 配置

要将 Moat device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=moat)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=moat) 按钮。

- 搜索 **Moat** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，Moat 集成将自动发现设备。

## 支持的设备

- [S2 智能温湿度传感器](https://www.moat-tech.com/product/smart-climate-sensor/)
