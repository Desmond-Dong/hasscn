---
title: Actiontec
ha_release: 0.7
ha_domain: actiontec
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
description: 如何将 Actiontec 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Actiontec** 集成 允许您通过查看连接到 [Actiontec](https://www.actiontec.com/) 设备的设备来检测存在。

支持的设备（已测试）：

- MI424WR (Verizon FIOS)

:::important
此设备跟踪器需要在路由器上启用 telnet。
:::

要在您的安装中使用此设备跟踪器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: actiontec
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
  description: 具有管理权限的用户的用户名，通常为 `admin`。
  required: true
  type: string
password:
  description: 您指定管理员帐户的密码。
  required: true
  type: string
```

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。
