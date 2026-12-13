---
title: Emby
ha_release: 0.32
ha_domain: emby
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - TV & streaming
ha_iot_class: Local Push
ha_quality_scale: legacy
ha_codeowners:
  - '@mezz64'
ha_platforms:
  - media_player
description: 将 Emby 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Emby** 集成 集成允许你从 Home Assistant 控制 [Emby](https://emby.media/) 多媒体系统。

要将 Emby 添加到你的安装中，请在你的 `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
media_player:
  - platform: emby
    host: YOUR_IP_ADDRESS
    api_key: YOUR_API_KEY
```

```yaml
host:
  description: 运行 Emby 的设备的主机名或 IP 地址。
  required: false
  default: localhost
  type: string
api_key:
  description: 用于身份验证的 API 密钥。
  required: true
  type: string
ssl:
  description: 使用 HTTPS/WSS 连接。你的 SSL 证书必须是有效的。
  required: false
  default: false
  type: boolean
port:
  description: 运行 Emby 的设备的端口号。
  required: false
  default: 8096（无 SSL），8920（SSL）
  type: integer
```
