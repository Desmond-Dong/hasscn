---
title: cmus
ha_release: 0.23
ha_domain: cmus
ha_category:
  - Music & radio services
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - media_player
description: 将 cmus 音乐播放器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**cmus** 集成 集成允许您从 Home Assistant 控制远程或本地机器上的 [cmus](https://cmus.github.io/) 音乐播放器。

要将 cmus 添加到您的安装中，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

在本地运行时如下所示：

```yaml
# Example configuration.yaml entry
media_player:
  - platform: cmus
```

如果 cmus 运行在远程服务器上：

```yaml
# Example configuration.yaml entry
media_player:
  - platform: cmus
    host: IP_ADDRESS_OF_CMUS_PLAYER
    password: YOUR_PASSWORD
```

```yaml
host:
  description: 运行 cmus 的机器的主机名或 IP 地址。注意，如果配置了远程 cmus，该实例必须配置为监听远程连接，这还需要设置密码。
  required: inclusive
  type: string
password:
  description: 您的 cmus 播放器的密码。
  required: inclusive
  type: string
port:
  description: cmus 套接字的端口。
  required: false
  default: 3000
  type: integer
name:
  description: 您希望在 Home Assistant 中为 cmus 播放器指定的名称。
  required: false
  default: cmus
  type: string
```
