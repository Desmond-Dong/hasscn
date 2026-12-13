---
title: rTorrent
ha_release: 0.81
ha_domain: rtorrent
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - NAS & servers
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 在 Home Assistant 中集成 rTorrent 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**rTorrent** 集成 集成允许您在 Home Assistant 中通过 [rTorrent](https://rakshasa.github.io/rtorrent/) 监控下载，并基于这些信息设置自动化。

要启用此 集成，请将以下行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: rtorrent
    url: "http://<user>:<password>@<host>:<port>/RPC2"
    monitored_variables:
      - 'current_status'
      - 'download_speed'
      - 'upload_speed'
      - 'all_torrents'
      - 'stopped_torrents'
      - 'complete_torrents'
      - 'uploading_torrents'
      - 'downloading_torrents'
      - 'active_torrents'
```

此传感器要求 rTorrent XML-RPC API 暴露在 HTTP 接口上。
请注意，出于安全原因，仅使用 rTorrent 的 SCGI 接口（默认 `localhost:5000`）将无法工作。
[官方参考文档](https://github.com/rakshasa/rtorrent/wiki/RPC-Setup-XMLRPC)介绍了如何设置该 HTTP 接口。

或者，也可以使用 [arch-rtorrentvpn](https://github.com/binhex/arch-rtorrentvpn) 容器，并将 `url` 设置为 `http://admin:rutorrent@127.0.0.1:9080/RPC2`。

```yaml
url:
  description: rTorrent XML-RPC API 的 HTTP 端点 URL。
  required: true
  type: string
name:
  description: 显示此 rTorrent 实例时使用的名称。
  required: false
  type: string
monitored_variables:
  description: 要监控的条件。
  required: true
  type: list
  keys:
    current_status:
      description: rTorrent 守护进程的状态。
    download_speed:
      description: 当前下载速度。
    upload_speed:
      description: 当前上传速度。
    all_torrents:
      description: 所有种子（torrent）的数量。
    stopped_torrents:
      description: 已停止的种子数量。
    complete_torrents:
      description: 已完整下载的种子数量。
    uploading_torrents:
      description: 正在做种（seeding）的种子数量。
    downloading_torrents:
      description: 正在下载（leeching）的种子数量。
    active_torrents:
      description: 正在活跃地（速度可测量）下载、做种或两者兼有的种子数量。
```
