---
title: Quantum Gateway
ha_release: 0.81
ha_domain: quantum_gateway
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Network presence
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@cisasteelersfan'
ha_platforms:
  - device_tracker
description: 将 Quantum Gateway 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Quantum Gateway** 集成 集成通过查看连接到 Verizon Fios 网关的设备来提供设备存在检测。

它已在 Verizon Fios-G1100 和 G3100 Quantum Gateway 上测试过。

## 配置

要在你的安装中使用 Verizon Fios Quantum Gateway，请将以下内容添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: quantum_gateway
    host: 192.168.1.1
    password: YOUR_PASSWORD
```

```yaml
host:
  description: 路由器的 IP 地址，例如 `192.168.1.1`。
  required: false
  type: string
  default: myfiosgateway.com
password:
  description: "`admin` 用户的密码。默认密码可能印在网关本身上。"
  required: true
  type: string
ssl:
  description: 连接网关时使用 HTTPS。新固件可能要求使用 HTTPS，而旧固件可能要求将其设为 False。
  required: false
  type: boolean
  default: true
```

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。
