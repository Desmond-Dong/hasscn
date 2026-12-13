---
title: Open ERZ
ha_release: 0.109
ha_domain: openerz
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Local services
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@misialq'
ha_platforms:
  - sensor
description: 如何将苏黎世市垃圾处理的 OpenERZ API 与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Open ERZ** 集成 集成使用 [OpenERZ](http://openerz.metaodi.ch/) API 访问苏黎世垃圾处理与回收局（Entsorgung und Recycling Zürich，ERZ）的数据。它会报告指定邮政编码和垃圾类型的下一次收取日期。

## 配置

要在您的安装中启用此 集成 集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: openerz
    zip: 8001
    waste_type: cardboard
```

可用（且经过测试）的垃圾类型有：`paper`、`cardboard`、`waste`、`cargotram`、`etram`、`organic` 和 `textile`。

```yaml
name:
  description: 显示此传感器时使用的名称。
  required: false
  type: string
zip:
  description: 收取地点的邮政编码。
  required: true
  type: string
waste_type:
  description: 要收取的垃圾类型。
  required: true
  type: string
  default: waste
```
