---
title: Samsung Family Hub
ha_release: 0.70
ha_domain: familyhub
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Cooking
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - camera
description: 在 Home Assistant 中集成 Samsung Family Hub 冰箱摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Samsung Family Hub** 集成 集成允许您在 Home Assistant 中获取 [Samsung Family Hub 冰箱](https://www.samsung.com/us/explore/family-hub-refrigerator/connected-hub/)内部的图像。

## 配置

要在您的安装中启用 Family Hub 摄像头，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
camera:
  - platform: familyhub
    ip_address: "IP_ADDRESS"
```

```yaml
ip_address:
  description: 您冰箱的 IP 地址。
  required: true
  type: string
```
