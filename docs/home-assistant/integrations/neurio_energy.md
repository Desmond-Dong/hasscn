---
title: Neurio energy
ha_release: 0.14
ha_domain: neurio_energy
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Meters & monitoring
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 将 Neurio 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

将您的 [Neurio](https://neur.io/) 电表信息集成到 Home Assistant 中。要获取 API 密钥和密钥（secret），请登录您的 [Neurio 账户](https://my.neur.io/#settings/applications/register) 并注册一个应用程序。请注意，主页 URL 和回调 URL 是可选的。

要在您的安装中启用此 集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: neurio_energy
    api_key: "CLIENT_ID"
    api_secret: "CLIENT_SECRET"
    sensor_id: "SENSOR_ID"
```

将会创建四个传感器，名称如下：

### 用电

- **Energy Usage**：当前有功功率使用量，单位为瓦特。每 10 秒更新一次。
- **Daily Energy Usage**：每日用电量，单位为千瓦时。每 2.5 分钟更新一次。

### 发电

- **Energy Production**：当前太阳能/发电功率，单位为瓦特。每 10 秒更新一次。
- **Daily Energy Production**：每日太阳能/发电量，单位为千瓦时。每 2.5 分钟更新一次。

发电传感器可用于监测连接到您的 Neurio 电表的太阳能电池板或其他发电来源。

```yaml
api_key:
  description: 您的账户/应用程序的 API 密钥。
  required: true
  type: string
api_secret:
  description: 您的账户/应用程序的 API 密钥（secret）。
  required: true
  type: string
sensor_id:
  description: "传感器 ID，是一个十六进制数字，显示在 [PWRView 网页](https://mypwrview.generac.com/#settings/sensors) 上，例如 `0x0000XXXXXXXXXXXX`。"
  required: true
  type: string
```
