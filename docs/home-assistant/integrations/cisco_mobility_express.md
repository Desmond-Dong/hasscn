---
title: Cisco Mobility Express
ha_release: 0.90
ha_domain: cisco_mobility_express
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Network presence
  - Routers & network
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@fbradyirl'
ha_platforms:
  - device_tracker
description: 将 Cisco Mobility Express 无线控制器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

这是一个用于 [Cisco](https://www.cisco.com) Mobility Express 无线控制器的在线检测（presence detection）扫描器。

要在您的安装中使用此设备追踪器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: cisco_mobility_express
    host: CONTROLLER_IP_ADDRESS
    username: YOUR_ADMIN_USERNAME
    password: YOUR_ADMIN_PASSWORD
```

```yaml
host:
  description: 控制器的 IP 地址，例如 `192.168.10.150`。
  required: true
  type: string
username:
  description: 具有管理员权限的用户名。
  required: true
  type: string
password:
  description: 您所提供管理员账户的密码。
  required: true
  type: string
ssl:
  description: 使用 HTTPS 而不是 HTTP 进行连接。
  required: false
  type: boolean
  default: false
verify_ssl:
  description: 启用或禁用 SSL 证书验证。如果您使用自签名 SSL 证书且尚未安装用于验证的 CA 证书，请设置为 false。
  required: false
  default: true
  type: boolean
```

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。
