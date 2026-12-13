---
title: Ambient Radio Weather Network
ha_release: 0.31
ha_domain: arwn
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Weather & alerts
  - DIY & makers
ha_iot_class: Local Push
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 在 Home Assistant 中集成 ARWN 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Ambient Radio Weather Network** 集成 是 [Ambient Radio Weather Network](https://github.com/sdague/arwn) 项目的客户端。它收集气象站数据，并将其发布到 MQTT 子树中。

要使用您的 ARWN 设置，您必须已经配置了 [MQTT](/home-assistant/integrations/mqtt/) 平台。然后将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: arwn
```

目前，所有温度、气压、湿度、降雨和风速传感器都会被显示。
