---
title: NZBGet
ha_release: 0.17
ha_domain: nzbget
ha_integration_type: service
ha_category:
  - NAS & servers
  - TV & streaming
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@chriscla'
ha_platforms:
  - sensor
  - switch
description: 如何在 Home Assistant 中集成 NZBGet 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# NZBGet

**NZBGet** 集成 集成（integration）允许您在 Home Assistant 中通过 [NZBGet](https://nzbget.net/) 监控和控制您的下载。它还允许您基于这些信息设置自动化。

## 配置

要将 NZBGet service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nzbget)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nzbget) 按钮。

- 搜索 **NZBGet** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

此集成将创建以下传感器：

- `nzbget_article_cache`：文章缓存大小（MB）。
- `nzbget_average_speed`：自服务器启动以来的平均下载速率（MB/s）。
- `nzbget_download_paused`：下载是否已暂停。
- `nzbget_speed`：当前下载速率（MB/s）。
- `nzbget_queue_size`：剩余待下载大小（MB）。
- `nzbget_disk_free`：NZBGet 存储位置的可用磁盘空间。
- `nzbget_post_processing_jobs`：后处理队列中 Par 任务或后处理脚本任务的数量。
- `nzbget_post_processing_paused`：后处理是否已暂停。
- `nzbget_uptime`：NZBGet 服务器运行时间。
- `nzbget_size`：自服务器启动以来已下载的数据量（MB）。
- `nzbget_speed_limit`：下载队列速度限制（MB/s）。

## 事件自动化

NZBGet 集成会持续监控 nzbget 的下载历史。当下载完成时，会在 Home Assistant 总线上触发一个可用于自动化的事件。

可能的事件有：

- `nzbget_download_complete`

该事件包含所下载 nzb 的名称、类别和状态。

在下载完成时发送 Telegram 消息的自动化示例：

```yaml
- alias: "Completed Torrent"
  triggers:
    - trigger: event
      event_type: nzbget_download_complete
      event_data:
        category: tv
  actions:
    - action: notify.telegram_notifier
      data:
        title: "Download completed!"
        message: "{{trigger.event.data.name}}"
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
