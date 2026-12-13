---
title: Worx Landroid
ha_release: 0.54
ha_domain: worxlandroid
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Garden & plants
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 有关如何在 Home Assistant 中集成 Worx Landroid WG796E.1 或 WG797E 作为传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Worx Landroid** 集成 集成可让您获取 Worx Landroid WG796E.1 或 WG797E 的当前状态、电池电量和错误状态。

要在您的安装中使用 Worx Landroid 割草机器人，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: worxlandroid
    host: 192.168.0.10
    pin: 1234
```

```yaml
host:
  description: 割草机器人的 IP 地址或主机名。
  required: true
  type: string
pin:
  description: 割草机器人的 PIN 码。
  required: true
  type: string
allow_unreachable:
  description: 允许割草机器人超出 Wi-Fi 范围而不引发错误。
  required: false
  type: boolean
  default: true
```
