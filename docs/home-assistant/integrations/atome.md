---
title: Atome Linky
ha_release: 0.99
ha_domain: atome
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Meters & monitoring
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@baqs'
ha_platforms:
  - sensor
description: 在 Home Assistant 中集成 Atome Linky 的用电数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Atome Linky** 集成 会从 [Direct Energy Atome 电表](https://total.direct-energie.com/particuliers/electricite/compteur-linky/atome) 获取您家的用电量。
这个特殊的小设备连接到 Linky 电表，并将实时数据发送到云平台。

由于该 API 没有官方文档，此集成会从 Atome 移动应用中使用的 API 获取数据，[该 API 托管在此处](https://esoftlink.esoftthings.com/)。

## 配置

要使用它，您需要直接从“Total Direct Energie”移动应用订购该设备。然后您需要跟进安装流程（Atome 应用中有所说明）。
配置（见下文）需要您在初始化 Atome 设备时创建的 Atome 用户名和密码。

接下来，将 Atome 传感器添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: atome
    username: YOUR_ATOME_USERNAME
    password: YOUR_ATOME_PASSWORD
```

```yaml
username:
  description: Atome 账户用户名。
  required: true
  type: string
password:
  description: Atome 账户密码。
  required: true
  type: string
```
