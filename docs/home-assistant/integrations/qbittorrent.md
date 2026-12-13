---
title: qBittorrent
ha_release: 0.84
ha_domain: qbittorrent
ha_integration_type: service
ha_category:
  - NAS & servers
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@geoffreylagaisse'
  - '@finder39'
ha_platforms:
  - diagnostics
  - sensor
  - switch
description: 有关如何在 Home Assistant 中集成 qBittorrent 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# qBittorrent

**qBittorrent** 集成 集成允许您在 Home Assistant 中通过 [qBittorrent](https://www.qbittorrent.org/) 监控下载，并根据相关信息设置自动化。您可以通过 `Alternative speed` 开关控制备用速度。

## 设置

此传感器需要启用 qBittorrent Web UI。[官方参考文档](https://github.com/qbittorrent/qBittorrent/wiki#webui-related)介绍了如何设置 Web UI。

## 配置

要将 qBittorrent service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=qbittorrent)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=qbittorrent) 按钮。

- 搜索 **qBittorrent** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

qBittorrent 集成将添加以下传感器：

- `sensor.qbittorrent_status`：qBittorrent 的状态 - `up_down`、`seeding`、`downloading` 或 `idle`。
- `sensor.qbittorrent_connection_status`：qBittorrent 的连接状态 - `connected`、`firewalled` 或 `disconnected`。
- `sensor.qbittorrent_upload_speed`：当前总上传速度（kB/s）。
- `sensor.qbittorrent_download_speed`：当前总下载速度（kB/s）。
- `sensor.qbittorrent_upload_speed_limit`：当前生效的 qBittorrent 上传速度限制（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）。
- `sensor.qbittorrent_download_speed_limit`：当前生效的 qBittorrent 下载速度限制（默认禁用）。
- `sensor.qbittorrent_alltime_upload`：累计上传的数据总量。
- `sensor.qbittorrent_alltime_download`：累计下载的数据总量。
- `sensor.qbittorrent_global_ratio`：全局分享比率（默认禁用）。
- `sensor.qbittorrent_all_torrents`：qBittorrent 中当前的种子总数。
- `sensor.qbittorrent_completed_torrents`：已完成下载的种子数量，包括正在做种、已停止、排队上传或正在校验的种子。
- `sensor.qbittorrent_active_torrents`：qBittorrent 中当前活跃的种子数量。
- `sensor.qbittorrent_inactive_torrents`：qBittorrent 中当前不活跃的种子数量。
- `sensor.qbittorrent_paused_torrents`：qBittorrent 中当前已暂停的种子数量。
- `sensor.qbittorrent_errored_torrents`：qBittorrent 中当前出错的种子数量。

## 开关

qBittorrent 集成添加了以下开关：

- `Alternative speed`：允许您启用或禁用 qBittorrent 的备用速度。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
