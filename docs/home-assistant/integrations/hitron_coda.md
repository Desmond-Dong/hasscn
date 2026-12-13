---
title: Rogers Hitron CODA
ha_release: 0.58
ha_domain: hitron_coda
ha_category:
  - Network presence
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - device_tracker
description: 将 Hitron CODA 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Rogers Hitron CODA** 集成 通过检查连接到 [Rogers Hitron CODA](https://www.rogers.com/customer/support/article/wi-fi-password-hitron-coda4582-cgn3amr-cgnm3552-cgn3acr-cgn3)
或 [Shaw Hitron CGNM](https://community.shaw.ca/docs/DOC-4066) 路由器的设备来提供设备在场检测（presence detection）。

要在你的安装中使用 Hitron 路由器，请将以下内容添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: hitron_coda
    host: !secret router_ip
    username: !secret router_username
    password: !secret router_password
    type: rogers
```

```yaml
host:
  description: 路由器的 IP 地址，例如 `192.168.0.1`。
  required: true
  type: string
username:
  description: 登录路由器所用的用户名（该用户应具有路由器 Web 界面的读取权限）。通常为 "cusadmin"。
  required: true
  type: string
password:
  description: 指定用户名的密码。通常为你的 Wi-Fi 密码。
  required: true
  type: string
type:
  description: 调制解调器的互联网服务提供商；"rogers" 或 "shaw"。默认为 "rogers"。
  required: false
  type: string
```

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。
