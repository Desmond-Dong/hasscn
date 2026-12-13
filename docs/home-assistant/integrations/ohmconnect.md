---
title: OhmConnect
ha_release: 0.26
ha_domain: ohmconnect
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Energy
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@robbiet480'
ha_platforms:
  - sensor
description: 关于 OhmConnect 传感器的文档。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**OhmConnect** 集成 集成将显示给定 OhmConnect ID 的当前 [OhmConnect](https://www.ohmconnect.com/) 状态。

OhmConnect 监控电网的实时状况。当污染严重且不可持续发电厂启动时，我们的用户会收到节能通知。通过在那个时间节约能源，加州就不必启动额外的发电厂，加州的能源管理部门会为此向您支付报酬。

## 配置

您可以在 [OhmConnect API 设置页面](https://login.ohmconnect.com/api/v2/settings) 找到您的 OhmConnect ID。它是 URL 中最后一个 `/` 之后的字符串，例如，对于 URL `https://login.ohmconnect.com/verify-ohm-hour/AbCd1e`，您的 ID 是 `AbCd1e`。

要启用 OhMConnect 集成 集成，请将以下行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: ohmconnect
    id: YOUR_OHMCONNECT_ID
```

```yaml
id:
  description: 您的 OhmConnect ID。
  required: true
  type: string
name:
  description: 在传感器上显示的名称。
  required: false
  default: OhmConnect Status
  type: string
```
