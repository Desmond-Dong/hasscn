---
title: Rollease Acmeda Automate
ha_release: 0.111
ha_domain: acmeda
ha_category:
  - Blinds & curtains
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@atmurray'
ha_platforms:
  - cover
  - sensor
description: 在 Home Assistant 中设置 Rollease Acmeda Automate 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Rollease Acmeda Automate

**Rollease Acmeda Automate** 集成 允许您通过 Rollease Acmeda Automate 集线器控制和监控窗帘。该集成直接与本地网络中的集线器通信，而不是通过云端或 RS-485 连接。设备以窗帘（cover）的形式进行监控和控制，并以传感器的形式监控电池状况。

## 支持的设备

- Automate Pulse Hub v1

## 配置

要将 Rollease Acmeda Automate integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=acmeda)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=acmeda) 按钮。

- 搜索 **Rollease Acmeda Automate** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 多个集线器

多个集线器可以通过发现功能透明地协同工作，因此您无需进行任何特殊设置。

## 注意事项

如果集线器的 IP 地址发生变化，您需要重新将其注册到 Home Assistant。为避免这种情况，您可以在路由器上为集线器设置 DHCP 保留，使其始终拥有相同的 IP 地址。

该集成具有以下限制：

- 不支持同时具有位置和倾斜功能的窗帘。
- 该集成不使用集线器中配置的房间和场景，请改用 Home Assistant 中的等效功能。
