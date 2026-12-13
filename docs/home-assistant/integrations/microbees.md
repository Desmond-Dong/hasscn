---
title: microBees
ha_release: 2024.3
ha_domain: microbees
ha_integration_type: hub
ha_category:
  - Smart home hubs
  - Plugs & switches
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@microBeesTech'
ha_platforms:
  - binary_sensor
  - button
  - climate
  - cover
  - light
  - sensor
  - switch
description: 将 microBees 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# microBees

**microBees** 集成允许您控制 [microBees 设备](https://www.microbees.com/)，例如插座和墙壁开关。
要使用此集成，您需要 OAuth2 Client ID 和 Client Secret 以及您的用户凭据。

要获取 OAuth2 Client ID 和 Client Secret，请前往 [microBees Developer Dashboard](https://developers.microbees.com/dashboard)，使用您的 microBees 账户登录并[创建一个新应用](https://developers.microbees.com/dashboard/?p=wizard)，为您的应用选择一个标签（Label），选择 WebApplication 并输入 https://my.home-assistant.io 作为网站 URL。

目前 Home Assistant 支持以下设备类型：
- **Switch**（开关）
- **Climate**（温控）
- **Cover**（卷帘）
- **Binary sensors**（二进制传感器）
- **Button**（按钮）
- **Light**（灯）
- **Sensor**（传感器）

注意：卷帘的状态可能未知。

## 配置

要将 microBees hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=microbees)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=microbees) 按钮。

- 搜索 **microBees** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
