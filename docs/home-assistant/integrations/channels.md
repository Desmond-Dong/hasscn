---
title: Channels
ha_release: 0.65
ha_domain: channels
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - media_player
description: 将 Channels 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Channels** 集成 允许您从 Home Assistant 控制 [Channels](https://getchannels.com/)。您可以在网络上运行的 Channels 实例上播放、暂停、跳转或跳过广告。

您喜爱的频道将作为源显示在 Home Assistant 的源列表中。

## 配置

要将 Channels 添加到您的安装中，请在您的 `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
media_player:
  - platform: channels
    name: Family Room Channels
    host: 192.168.1.50
```

```yaml
host:
  description: 运行 Channels 的设备的 IP 地址，例如 `192.168.1.50`。
  required: true
  type: string
port:
  description: Channels 可访问的端口。
  required: false
  default: 57000
  type: integer
name:
  description: Channels 实例在 Home Assistant 中的名称，例如 `Family Room Channels`。
  required: false
  default: Channels
  type: string
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
