---
title: Ankuoo REC Switch
ha_release: 0.81
ha_domain: recswitch
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Plugs & switches
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - switch
description: 将 Ankuoo REC Switch 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Ankuoo REC Switch** 集成 允许您控制 Ankuoo REC Switch 设备。

支持的设备（已测试）：

- Ankuoo RecSwitch MS6126
- Lumitek CSW201 NEO WiFi
- MALMBERGS CSW201

## 配置

要启用此开关，请将以下行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
switch:
  - platform: recswitch
    host: "IP_ADDRESS"
    mac: "MAC_ADDRESS"
```

```yaml
host:
  description: 设备的 IP 地址或主机名。
  required: true
  type: string
mac:
  description: 设备的 MAC 地址。
  required: true
  type: string
name:
  description: 在前端中使用的名称。
  required: false
  type: string
```
