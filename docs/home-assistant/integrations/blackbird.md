---
title: Monoprice Blackbird Matrix Switch
ha_release: 0.68
ha_domain: blackbird
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Media & entertainment
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - media_player
description: 如何将 Monoprice Blackbird 4k 8x8 HDBaseT 矩阵切换器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Monoprice Blackbird 矩阵切换器** 集成 允许您通过串口或 IP 连接控制 [Monoprice Blackbird 矩阵切换器](https://www.monoprice.com/product?p_id=21819)（8x8），此集成不支持 4x4 矩阵切换器。

要将 Blackbird 8x8 设备添加到您的安装中，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
media_player:
  - platform: blackbird
    port: /dev/ttyUSB0
    zones:
      1:
        name: Living Room
    sources:
      3:
        name: BluRay
```

```yaml
port:
  description: Blackbird 矩阵切换器所连接的串口。[`port`](#port) 和 [`host`](#host) 不能同时指定。
  required: exclusive
  type: string
host:
  description: Blackbird 矩阵切换器的 IP 地址。[`port`](#port) 和 [`host`](#host) 不能同时指定。
  required: exclusive
  type: string
zones:
  description: 这是可用区域的列表。有效的区域为 1、2、3、4、5、6、7、8。每个区域必须指定一个名称。
  required: true
  type: map
  keys:
    ZONE_NUMBER:
      description: 区域的名称。
      type: string
sources:
  description: 可用信号源的列表。有效的信号源编号为 1、2、3、4、5、6、7、8。每个信号源编号对应 Blackbird 矩阵切换器上的输入编号。与区域类似，每个信号源必须指定一个名称。
  required: true
  type: map
  keys:
    ZONE_NUMBER:
      description: 信号源的名称。
      type: string
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
