---
title: Ziggo Mediabox XL
ha_release: 0.60
ha_domain: ziggo_mediabox_xl
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - media_player
description: 将 Ziggo Mediabox XL 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Ziggo Mediabox XL** 集成 允许您从 Home Assistant 控制 [Ziggo](https://www.ziggo.nl/) Mediabox XL。

要将 Ziggo Mediabox XL 添加到您的安装中，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
media_player:
  - platform: ziggo_mediabox_xl
    host: 192.168.0.123
    name: Ziggo Mediabox
```

```yaml
host:
    description: 设备的主机名或地址。
    required: true
    type: string
  name:
    description: 在前端中使用的设备名称。
    required: false
    type: string
```

频道信息（编号和名称）会在启动时从 ziggo.nl 下载。

#### 媒体盒的准备工作

请确保在媒体盒的设置菜单中启用家庭网络（"mijn thuisnetwerk"）服务。设置好媒体库（"mediabiblotheek"）后，我们就可以判断设备是开启还是关闭状态。否则，该 集成 将无法启动。
