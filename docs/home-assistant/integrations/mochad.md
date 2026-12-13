---
title: Mochad
ha_release: 0.32
ha_domain: mochad
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Wireless protocols
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - light
  - switch
description: 将 Mochad 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Mochad** 集成 是用于集成所有由 [mochad](https://sourceforge.net/projects/mochad/) 控制的 X10 平台的主要集成。除了此集成之外，您还需要单独设置您的 X10 设备。

目前 Home Assistant 支持以下设备类型：

- [灯](#light)
- [开关](#switch)

## 配置

要将您的 Mochad 设备与 Home Assistant 集成，请在您的 `configuration.yaml` 文件中添加以下部分。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
mochad:
```

```yaml
host:
  description: mochad 运行所在的主机。
  required: false
  type: string
  default: localhost
port:
  description: mochad 运行所在的端口。
  required: false
  type: integer
  default: 1099
```

## 示例

完整的配置示例如下所示：

```yaml
# Example configuration.yaml entry
mochad:
  host: localhost
  port: 1099
```

## 灯

`mochad` 灯平台让您可以控制支持 X10 的调光器/灯设备。

要启用此传感器，您首先必须设置 [mochad 集成](#configuration)，然后将以下内容添加到您的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
light:
  - platform: mochad
    devices:
      - address: a1
      - address: a5
```

```yaml
address:
  description: 灯的 X10 地址。
  required: true
  type: string
name:
  description: 灯的名称。
  required: false
  default: x10_light_dev_address
  type: string
comm_type:
  description: pl（电力线）或 rf（射频）。
  required: false
  default: pl
  type: string
brightness_levels:
  description: X10 灯设备支持的亮度级别数。可以是 32、64 或 256（注意，发送到设备的最大值将是 n-1，因为它从 0 开始）。
  required: false
  default: 32
  type: integer
```

## 开关

`mochad` 开关平台让您可以控制支持 X10 的开关设备。

要启用此传感器，您首先必须设置 [mochad 集成](#configuration)，然后将以下内容添加到您的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: mochad
    devices:
      - address: a1
      - address: a5
```

```yaml
address:
  description: 开关的 X10 地址。
  required: true
  type: string
name:
  description: 开关的名称。
  required: false
  default: x10_switch_dev_*address*
  type: string
comm_type:
  description: pl（电力线）或 rf（射频）。
  required: false
  default: pl
  type: string
```
