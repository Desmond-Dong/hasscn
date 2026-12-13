---
title: SwitchBee
ha_release: 2022.10
ha_domain: switchbee
ha_integration_type: hub
ha_category:
  - Smart home hubs
  - Plugs & switches
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@jafar-atili'
ha_platforms:
  - button
  - climate
  - cover
  - light
  - switch
description: 关于如何将 SwitchBee 配件集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# SwitchBee

[SwitchBee](https://www.switchbee.com) 是一家创新公司，致力于让智能家居对任何家庭环境都更加易用和经济实惠。

目前支持以下设备类型：

- 开关（Switch）
- 定时电源开关（热水器）
- 组开关
- 定时开关
- 窗帘
- Somfy 窗帘
- 灯（调光器）
- 场景
- 温控器

配置 SwitchBee 集成后，支持的设备将被自动发现。

## 配置

要将 SwitchBee hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=switchbee)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=switchbee) 按钮。

- 搜索 **SwitchBee** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
