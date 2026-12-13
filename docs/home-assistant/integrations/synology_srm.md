---
title: Synology SRM
ha_release: 0.87
ha_domain: synology_srm
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Routers & network
  - Network presence
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@aerialls'
ha_platforms:
  - device_tracker
description: 将 Synology SRM 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

此集成允许您通过查看连接到 [Synology SRM](https://www.synology.com/srm) 路由器的设备来检测是否有人在家。

## 配置

要在您的安装中使用此设备追踪器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: synology_srm
    host: 192.168.1.254
    password: YOUR_ADMIN_PASSWORD
```

```yaml
host:
  description: Synology SRM 路由器的主机名或 IP 地址，例如 `192.168.1.1` 或 `router.mydomain.local`
  required: true
  type: string
port:
  description: 连接到 Synology SRM 路由器的端口。
  required: false
  default: 8001
  type: integer
username:
  description: 具有管理员权限的用户名。
  required: false
  default: admin
  type: string
password:
  description: 您所提供管理员账户的密码。
  required: true
  type: string
ssl:
  description: 使用 HTTPS 而不是 HTTP 进行连接。
  required: false
  default: true
  type: boolean
verify_ssl:
  description: 启用或禁用 SSL 证书验证。
  required: false
  default: false
  type: boolean
```

有关在 SRM 上创建多个管理员的说明，请参阅 [Synology 知识中心](https://kb.synology.com/en-id/SRM/tutorial/Create_multiple_administrator_accounts_on_Synology_Router)。

已知支持的型号列表：

- RT1900ac
- RT2600ac
- MR2200ac
- RT6600ax

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。
