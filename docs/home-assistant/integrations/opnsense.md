---
title: OPNsense
ha_release: 0.105
ha_domain: opnsense
ha_integration_type: hub
ha_category:
  - Network presence
  - Routers & network
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@HarlemSquirrel'
  - '@Snuffy2'
ha_platforms:
  - device_tracker
description: 如何配置 OPNsense 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# OPNsense

[OPNsense](https://opnsense.org/) 是一个基于 FreeBSD 的开源防火墙和路由平台。Home Assistant 目前支持以下设备类型：

- [设备存在检测](#presence-detection)

## 配置

要将 OPNsense hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=opnsense)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=opnsense) 按钮。

- 搜索 **OPNsense** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：路由器 API 的完整 URL。例如，`https://router.local:443/api`
- **`API key`**：API 密钥。
- **`API secret`**：与您的 API 密钥配对并用于身份验证的密钥。
- **`Verify SSL`**：是否验证路由器的 SSL 证书。除非您的路由器在可信环境中使用自签名证书，否则请保持启用。禁用证书验证会降低安全性，因为 Home Assistant 将无法再确认其连接的是正确的路由器。
- **`Tracker interfaces`**：可选择限制用于设备扫描的接口。

API 密钥和 API 密钥值需要通过 Web 界面从您的 OPNsense 路由器获取。有关此过程的更多信息，请参阅 OPNsense [文档](https://docs.opnsense.org/development/how-tos/api.html#creating-keys)。

API 用户需要以下权限：

- GUI Name: Diagnostics: ARP Table
- GUI Name: Status: Interfaces
- GUI Name: System: Firmware

## 设备存在检测

此平台通过查看连接到 OPNsense 路由器的设备来检测设备存在。
