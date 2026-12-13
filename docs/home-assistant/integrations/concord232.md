---
title: Concord232
ha_release: 0.31
ha_domain: concord232
ha_category:
  - Alarm systems
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - alarm_control_panel
  - binary_sensor
description: 将 Interlogix/GE Concord4 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Concord232** 集成 提供与支持 RS-232 自动化控制面板接口模块（或内置该模块）的 GE、Interlogix（及其他品牌）报警面板的集成。支持的面板包括 Concord 4。

要使用此平台，您需要安装外部的 concord232 客户端和服务器。服务器必须运行在连接到自动化模块串行端口的设备上。客户端必须安装在运行 Home Assistant 的机器上。这两者通常是同一台机器，但并非必须如此。有关设置和测试客户端与服务器的更多详细信息，请参阅 [GitHub 上的 concord232 项目](https://github.com/JasonCarter80/concord232)。

目前 Home Assistant 支持以下设备类型：

- [报警](#alarm-control-panel)
- [二进制传感器](#binary-sensor)

## 报警控制面板

要启用报警控制面板平台，请将以下行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
alarm_control_panel:
  - platform: concord232
```

```yaml
host:
  description: concord232 服务器进程运行所在的主机。
  required: false
  type: string
  default: localhost
port:
  description: 报警面板监听的端口。
  required: false
  type: integer
  default: 5007
code:
  description: 如果定义，则指定在前端启用或禁用报警所需的密码。
  required: false
  type: string
mode:
  description: audible/silent，如果定义，则指定在 Home 模式布防时报警面板应发出声音还是保持静音。
  required: false
  type: string
  default: audible
```

## 二进制传感器

要启用二进制传感器平台，请将以下行添加到您的 `configuration.yaml` 中：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: concord232
```

```yaml
host:
  description: concord232 服务器进程运行所在的主机。
  required: false
  type: string
  default: localhost
port:
  description: 报警面板监听的端口。
  required: false
  type: integer
  default: 5007
```
