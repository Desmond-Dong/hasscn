---
title: LAGUTE LW-12
ha_release: 0.71
ha_domain: lw12wifi
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - LED strips & controllers
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - light
description: 在 Home Assistant 中设置 Lagute LW-12 Wifi LED 控制器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**LAGUTE LW-12** 集成 支持 Lagute LW-12 Wifi LED 控制器。

## 配置

要启用这些灯，请在您的 `configuration.yaml` 文件中添加以下几行。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
light:
  - platform: lw12wifi
    host: IP_ADDRESS_CONTROLLER
```

```yaml
host:
  description: 要控制的 LW-12 LED 灯带的主机名或 IP 地址。
  required: true
  type: string
port:
  description: 某些 LW-12 控制器固件版本监听不同的端口。
  required: false
  type: integer
  default: 5000
name:
  description: 在前端中使用的名称。
  required: false
  type: string
  default: LW-12 FC
```
