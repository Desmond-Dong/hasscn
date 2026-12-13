---
title: MQTT room presence
ha_release: 0.27
ha_domain: mqtt_room
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Presence & location
  - DIY & makers
ha_iot_class: Local Push
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中追踪房间内设备存在状态的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**MQTT room presence** 集成 集成允许您使用 MQTT 客户端检测设备的室内位置。

## 配置

要在您的安装中使用此设备追踪器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: mqtt_room
    device_id: 123testid
    state_topic: "espresense/devices/123testid"
```

```yaml
away_timeout:
  description: 如果没有更新，经过该秒数后状态将被设置为 `not_home`。`0` 表示禁用此检查。
  required: false
  default: 0
  type: integer
device_id:
  description: 此传感器要追踪的设备 ID。
  required: true
  type: string
name:
  description: 传感器的名称。
  required: false
  default: Room Sensor
  type: string
state_topic:
  description: 包含房间所有子主题的主题。
  required: true
  type: string
timeout:
  description: "经过该秒数后，房间存在状态将被视为过期。例如：device1 在 scanner1 处被报告距离为 1。之后 scanner1 没有再发送更新。5 秒后，scanner2 报告 device1 距离为 2。由于已超过超时时间，旧的位置信息将被丢弃，采用 scanner2 的新信息。"
  required: false
  default: 5
  type: integer
unique_id:
  description: "唯一标识此房间传感器的 ID。如果两个传感器具有相同的唯一 ID，Home Assistant 将抛出异常。"
  required: false
  type: string
```

## 用法

应发布到房间主题的 JSON 示例：

```json
{
  "id": "123testid",
  "name": "Test Device",
  "distance": 5.678
}
```

### 设置客户端

此集成可与任何以给定格式发送数据的软件配合使用。每个客户端应将发现的设备发布到所配置主题的各自子主题中。
您无需开发自己的应用程序，也可以使用以下任意一个现成的客户端：

- [**ESPresense**](https://github.com/ESPresense/ESPresense)：ESP32-MQTT-room 的分支，具有指纹识别、tile 支持、卡尔曼滤波，基于 C++/Platformio
- [**ESP-32-BLE-Scanner for Home Assistant**](https://github.com/HeimdallMidgard/ESP-32-BLE-Scanner)：基于 ESP32 的 Home Assistant BLE 存在检测，带有 Web 图形界面
- [**room-assistant**](https://github.com/mKeRix/room-assistant)：查找 Bluetooth LE 信标，基于 Node.js
- [**Happy Bubbles Presence Server**](https://github.com/happy-bubbles/presence)：用于 Happy Bubbles BLE 扫描设备的存在检测服务器，基于 Go
- [**ESP32-MQTT-room**](https://jptrsn.github.io/ESP32-mqtt-room/)：运行在 ESP32 上，查找 Bluetooth LE 设备，基于 C++/Arduino
- [**OpenMQTTGateway**](https://github.com/1technophile/OpenMQTTGateway)：使用 ESP32 Bluetooth Low Energy 扫描智能手表/手环等 BLE 广播设备，以获取传感器数值
