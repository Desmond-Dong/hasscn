---
title: Shodan
ha_release: 0.51
ha_domain: shodan
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Monitoring
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@fabaff'
ha_platforms:
  - sensor
description: 将 Shodan 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Shodan** 集成 用于显示 [Shodan](https://www.shodan.io/) 查询的结果总数。

登录后点击右上角的“Show API Key”，或前往“我的账户”页面，即可获取您的 API 密钥。

要启用此 集成，请将以下行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

file:

```yaml
# Example configuration.yaml entry
sensor:
  - platform: shodan
    api_key: SHODAN_API_KEY
    query: "home-assistant"
```

```yaml
api_key:
    description: Shodan.io 的 API 密钥。
    required: true
    type: string
  query:
    description: 搜索字符串。
    required: true
    type: string
  name:
    description: Shodan 传感器的名称。
    required: false
    type: string
```
