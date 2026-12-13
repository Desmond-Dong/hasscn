---
title: Linux Battery
ha_release: 0.28
ha_domain: linux_battery
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Monitoring
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@fabaff'
ha_platforms:
  - sensor
description: 将 Linux 电池信息集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Linux Battery** 集成 集成使用本地 Linux 系统中存储在 `/sys/class/power_supply/` 的信息来显示电池当前状态的详细信息。

要在您的安装中设置电池传感器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: linux_battery
```

```yaml
name:
  description: 用于前端的友好名称。
  required: false
  default: Battery
  type: string
battery:
  description: 电池的编号。
  required: false
  default: 1
  type: integer
system:
  description: "本地系统类型。支持 `linux` 和 `android`。"
  required: false
  default: "`linux`"
  type: string
```
