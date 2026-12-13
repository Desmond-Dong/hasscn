---
title: Skybeacon
ha_release: 0.37
ha_domain: skybeacon
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Temperature & humidity
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 将 MiFlora BLE 植物传感器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Skybeacon** 集成 支持由 [CR2477](https://cnsky9.en.alibaba.com/) 供电、带有温度/传感器模块的 [iBeacon](https://en.wikipedia.org/wiki/IBeacon)/eddystone 传感器。

## 配置

要在您的安装中使用 Skybeacon 集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: skybeacon
    mac: "xx:xx:xx:xx:xx:xx"
    monitored_conditions:
      - temperature
      - humidity
```

```yaml
mac:
  description: "传感器的 MAC 地址。您可以通过在命令行运行 `hcitool lescan` 来找到它。"
  required: true
  type: string
name:
  description: Skybeacon 传感器的名称。
  required: false
  type: string
  default: Skybeacon
monitored_conditions:
  description: 需要监测的参数。
  required: false
  type: list
  keys:
    temperature:
      description: 传感器所在位置的温度。
    humidity:
      description: 传感器所在位置的湿度。
```
