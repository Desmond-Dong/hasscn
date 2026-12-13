---
title: MQTT JSON
ha_release: 0.44
ha_domain: mqtt_json
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Trackers
  - DIY & makers
ha_iot_class: Local Push
ha_quality_scale: legacy
ha_platforms:
  - device_tracker
description: 关于如何在 Home Assistant 中使用 MQTT JSON 追踪设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**MQTT JSON** 集成 集成允许您通过监测 MQTT 主题（topic）中的新位置来检测设备的存在。要使用此平台，您需要为每台设备指定一个唯一的主题。

## 配置

要在您的安装中使用此设备追踪器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: mqtt_json
    devices:
      paulus_oneplus: location/paulus
      annetherese_n4: location/annetherese
```

```yaml
devices:
  description: 设备及其主题的列表。
  required: true
  type: list
qos:
  description: 主题的 QoS 等级。
  required: false
  type: string
```

## 用法

此平台接收包含 GPS 信息的 JSON 格式载荷（payload），例如：

```json
{"longitude": 1.0,"gps_accuracy": 60,"latitude": 2.0,"battery_level": 99.9}
```

其中 `longitude` 是经度，`latitude` 是纬度，`gps_accuracy` 是以米为单位的精度，`battery_level` 是发送更新的设备的当前电池电量。
`longitude` 和 `latitude` 是必需的键，`gps_accuracy` 和 `battery_level` 是可选的。
