---
title: Aruba
ha_release: 0.7
ha_domain: aruba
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
description: 将 Aruba 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

本 集成 通过查看连接到 [Aruba Instant](https://www.arubanetworks.com/products/networking/aruba-instant/) 设备的设备来检测是否有人在家。

支持的设备（已测试）：

- Aruba AP-105
- Aruba AP-205
- Aruba AP-505
- Aruba AP-515
- Aruba IAP-315
- Aruba IAP-335
- Aruba Instant IAP-275

:::important
此设备跟踪器需要在路由器上启用 telnet。
:::

要在您的安装中使用此设备跟踪器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: aruba
    host: YOUR_ROUTER_IP
    username: YOUR_ADMIN_USERNAME
    password: YOUR_ADMIN_PASSWORD
```

```yaml
host:
  description: 路由器的 IP 地址，例如 `192.168.1.1`。
  required: true
  type: string
username:
  description: 具有管理员权限的用户的用户名，通常为 `admin`。
  required: true
  type: string
password:
  description: 您所提供管理员账户的密码。
  required: true
  type: string
```

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。
