---
title: Russound RNET
ha_release: 0.25
ha_domain: russound_rnet
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Speakers & audio
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@noahhusby'
ha_platforms:
  - media_player
description: 将 Russound RNET 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Russound RNET** 集成 允许您控制使用 RNET 协议的 Russound 设备。

此集成最初针对具有六个区域和六个音源的 Russound CAV6.6 主机进行了测试。它也适用于 Russound CAA66，但请务必使用空调制解调器（null-modem）线缆。如果您通过 RNET 链路端口连接了多个控制器，则每增加 6 个区域就对应相应的控制器 ID。

只能通过 TCP 连接到 Russound 设备，您可以使用 TCP 转串口的网关，例如 [tcp_serial_redirect](https://github.com/pyserial/pyserial/blob/master/examples/tcp_serial_redirect.py)

## 支持的设备

此集成允许您连接以下控制器：

- Russound CAS44
- Russound CAA66
- Russound CAM6.6
- Russound CAV6.6

要将 集成 添加到您的安装中，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
media_player:
  - platform: russound_rnet
    host: 192.168.1.10
    port: 1337
    name: Russound
    zones:
      1:
        name: Main Bedroom
      2:
        name: Living Room
      3:
        name: Kitchen
      4:
        name: Bathroom
      5:
        name: Dining Room
      6:
        name: Guest Bedroom
      # controller 2 - zone 1 (connected via RNET link ports)
      7:
        name: Basement Recroom
    sources:
      - name: Sonos
      - name: Sky+
```

```yaml
host:
  description: TCP 网关的 IP 地址。
  required: true
  type: string
port:
  description: TCP 网关的端口。
  required: true
  type: integer
name:
  description: 设备的名称。
  required: true
  type: string
zones:
  description: 可用区域的列表。
  required: true
  type: integer
sources:
  description: 可用音源的列表，必须按照它们连接到设备的顺序排列。
  required: true
  type: list
```
