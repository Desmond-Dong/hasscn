---
title: Supervisord
ha_release: 0.20
ha_domain: supervisord
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Monitoring
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 有关如何在 Home Assistant 中集成 Supervisord 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Supervisord** 集成 允许您跟踪 [Supervisord](http://supervisord.org/) 的状态。

您需要在 `/etc/supervisord.conf` 配置文件中启用 HTTP 功能。

```text
[inet_http_server]
port=127.0.0.1:9001
```

重启 `supervisord` 之后，您应该能够访问其 Web 界面。如有需要，可以将其添加为[网页仪表盘](/home-assistant/dashboards/dashboards/#webpage-dashboard)。

<p class='img'>
  <img src='/home-assistant/images/screenshots/supervisor.png' />
</p>

要在您的安装中使用此 集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: supervisord
```

```yaml
url:
  description: 要跟踪的 URL。
  required: false
  default: "`http://localhost:9001/RPC2`"
  type: string
```
