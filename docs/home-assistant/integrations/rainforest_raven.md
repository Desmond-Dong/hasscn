---
title: Rainforest RAVEn
ha_release: 2024.2
ha_domain: rainforest_raven
ha_integration_type: hub
ha_category:
  - Meters & monitoring
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@cottsay'
ha_platforms:
  - diagnostics
  - sensor
description: 如何在 Home Assistant 中设置 Rainforest RAVEn 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Rainforest RAVEn

Rainforest Automation, Inc. 的 RAVEn 系列设备包括 [EMU-2](https://www.rainforestautomation.com/rfa-z105-2-emu-2-2/)，这是一种无线设备，可直接从您的公用事业电表中读取用电信息。此集成通过 USB 连接到 Home Assistant 实例上连接的 RAVEn 兼容设备，以集成瞬时功率需求、累计用电量和当前单价。

## 配置

要将 Rainforest RAVEn hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rainforest_raven)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rainforest_raven) 按钮。

- 搜索 **Rainforest RAVEn** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
