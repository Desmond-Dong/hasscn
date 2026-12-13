---
title: DD-WRT
ha_release: pre 0.7
ha_domain: ddwrt
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Routers & network
  - Network presence
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - device_tracker
description: 将基于 DD-WRT 的路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**DD-WRT** 集成 集成通过查看连接到基于 [DD-WRT](https://dd-wrt.com/) 的路由器的设备来提供设备存在检测。

要在您的安装中使用 DD-WRT 路由器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: ddwrt
    host: ROUTER_IP_ADDRESS
    username: YOUR_ADMIN_USERNAME
    password: YOUR_ADMIN_PASSWORD
```

```yaml
host:
  description: 路由器的 IP 地址，例如 `192.168.1.1`。
  required: true
  type: string
username:
  description: 具有管理员权限的用户名，通常为 `admin`。
  required: true
  type: string
password:
  description: 您所提供管理员账户的密码。
  required: true
  type: string
ssl:
  description: 是否通过 HTTPS 连接。
  required: false
  type: boolean
  default: false
verify_ssl:
  description: 禁用 HTTPS 资源的 SSL/TLS 验证，例如用于自签名证书。
  required: false
  type: boolean
  default: true
wireless_only:
  description: 是否仅列出直接通过 Wi-Fi 连接到路由器的设备，还是也包括通过以太网或其他网络接入点连接的设备。
  required: false
  type: boolean
  default: true
```

默认情况下，Home Assistant 每 5 秒从 DD-WRT 获取一次已连接设备的信息。
有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。
