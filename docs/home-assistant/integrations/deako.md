---
title: Deako
ha_release: 2024.10
ha_domain: deako
ha_category:
  - Plugs & switches
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@sebirdman'
  - '@balake'
  - '@deakolights'
  - '@iulianmac'
ha_platforms:
  - light
description: 有关如何将 Deako Smart Lighting 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Deako

**Deako Smart Lighting** 集成 集成允许您从 Home Assistant 控制 [Deako](https://deako.com) 设备。

## 前提条件

要使此集成正常工作，您的设备必须显示为**在线**状态，可以在 Deako 应用中查看。设备完成初始设置并在线后，就不再需要 Deako 应用了。没有该应用，设备仍可继续工作。

## 配置

要将 Deako integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=deako)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=deako) 按钮。

- 搜索 **Deako** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的设备

- 所有 Deako 智能设备

目前不支持的功能：

- Deako 分组
- Deako 场景
