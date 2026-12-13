---
title: OpenEnergyMonitor WiFi Thermostat
ha_release: 0.39
ha_domain: oem
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Thermostats & heating
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - climate
description: 如何将 OpenEnergyMonitor 恒温器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

本集成支持由 [OpenEnergyMonitor](https://web.archive.org/web/20220426080315/https://shop.openenergymonitor.com/wifi-mqtt-relay-thermostat/)（存档页面，已停止销售）销售的基于 ESP8266 的“WiFi MQTT Relay / Thermostat”。底层[库](https://oemthermostat.readthedocs.io/)仅支持[原始设备](https://harizanov.com/2014/12/wifi-iot-3-channel-relay-board-with-mqtt-and-http-api-using-esp8266/)的这一种继电器变体。

该平台在恒温器的“手动”模式下控制其设定点。

要进行设置，请将以下信息添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
climate oem:
  - platform: oem
    host: 192.168.0.100
```

```yaml
host:
  description: 恒温器的 IP 地址或主机名。
  required: true
  type: string
port:
  description: Web 界面的端口。
  required: false
  default: 80
  type: integer
name:
  description: 前端使用的名称。
  required: false
  default: Thermostat
  type: string
username:
  description: Web 界面的用户名（如果已设置）。
  required: inclusive
  type: string
password:
  description: Web 界面的密码（如果已设置）。
  required: inclusive
  type: string
```
