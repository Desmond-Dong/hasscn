---
title: Sanix
ha_release: 2024.5
ha_domain: sanix
ha_integration_type: device
ha_category:
  - Water
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@tomaszsluszniak'
ha_platforms:
  - sensor
description: 如何在 Home Assistant 中集成 Sanix 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Sanix

**Sanix** 集成 允许您从 [BIT Complex](https://bitcomplex.pl/) 生产的 Sanix 设备获取水/污水液位传感器的测量数据。

## 前提条件

要设置该 集成，请前往 [Sanix 仪表盘](https://sanix.bitcomplex.pl) 并登录您的账户。

并非任何人都可以从 API 拉取您的数据。您需要使用 API 令牌进行身份验证。要获取您的 API 令牌，请在 [Sanix 仪表盘](https://sanix.bitcomplex.pl) 上前往 **Help**（帮助）页面，在 **System version**（系统版本）下方复制您的 API 令牌。在 Home Assistant 中进行设置时您将需要它。

## 配置

要将 Sanix device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sanix)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sanix) 按钮。

- 搜索 **Sanix** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 硬件支持

- Sanix S M25（<b>3.10</b> 固件版本）。
