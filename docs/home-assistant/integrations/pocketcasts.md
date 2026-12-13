---
title: Pocket Casts
ha_release: 0.39
ha_domain: pocketcasts
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Music & radio services
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 有关如何在 Home Assistant 中设置 Pocket Casts 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Pocket Casts** 集成 可让你在 [Pocket Casts](https://play.pocketcasts.com/) 上监控你最喜爱的播客中有多少集尚未播放。此集成需要 [Pocket Casts + Plus](https://www.pocketcasts.com/plus/) 订阅才能使用！

## 配置

要启用此传感器，请将以下行添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: pocketcasts
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
```

```yaml
username:
  description: 用于访问 PocketCasts 服务的用户名。
  required: true
  type: string
password:
  description: 给定用户名对应的密码。
  required: true
  type: string
```
