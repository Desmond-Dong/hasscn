---
title: UPC Connect Box
ha_release: 0.36
ha_domain: upc_connect
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Network presence
  - Routers & network
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@pvizeli'
  - '@fabaff'
ha_platforms:
  - device_tracker
description: 将 UPC ConnectBox 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**UPC Connect Box** 集成 集成通过查看连接到 [Connect Box](https://www.upc.ch/en/internet/learn-about-internet/) 的设备来提供在线检测（presence detection）。该路由器由 [Liberty Global](https://www.libertyglobal.com)（在瑞士也称为 UPC Cablecom）提供，Liberty Global 是瑞士、奥地利、荷兰（以 Ziggo 品牌运营）、匈牙利（以 Vodafone 品牌运营）和波兰（以 PLAY 品牌运营）的互联网服务提供商。

:::important
此集成的工作方式是使用密码登录路由器。路由器在任何时候只能有一个活动会话，因此如果您想访问路由器设置，请先停止 Home Assistant。
:::

要在您的安装中使用 Connect Box，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: upc_connect
    password: PASSWORD
```

```yaml
password:
  description: 路由器的密码。
  required: true
  type: string
host:
  description: 路由器的 IP 地址。
  required: false
  default: 192.168.0.1
  type: string
```

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。

已知还可与以下设备配合使用：
 - Irish Virgin Media Super Hub 3.0
 - Unitymedia Connect Box (DE)
 - Ziggo Connectbox (NL)
 - Compal CH7465LG ED 3.0 - Connect box (UPC / Vodafone CZ / Vodafone HU)
