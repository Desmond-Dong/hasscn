---
title: Apple iTunes
ha_release: 0.7.3
ha_domain: itunes
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Music & radio services
  - Speakers & audio
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - media_player
description: 将 iTunes 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Apple iTunes** 集成 允许您从 Home Assistant 控制 [iTunes](https://apple.com/itunes/)。它使用一个您在 Mac 上运行的第三方服务器，名为 [itunes-api](https://github.com/maddox/itunes-api)。可以远程播放、暂停或跳过 Mac 上运行的 iTunes 中的歌曲。

除了控制 iTunes 之外，您可用的 AirPlay 端点也将被添加为媒体播放器。然后您可以单独对它们进行寻址，打开、关闭它们或调整其音量。

## 配置

要将 iTunes 添加到您的安装中，请在您的 `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
media_player:
  - platform: itunes
    host: 192.168.1.50
```

```yaml
host:
  description: itunes-api API 的 IP 地址，例如 192.168.1.50。
  required: true
  type: string
port:
  description: itunes-api 可访问的端口，例如 8181。
  required: false
  default: 8181
  type: integer
```
