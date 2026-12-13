---
title: Radarr
ha_release: 0.47
ha_domain: radarr
ha_integration_type: service
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@tkdrob'
ha_platforms:
  - binary_sensor
  - calendar
  - sensor
description: 将 Radarr 传感器与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Radarr

**Radarr** 集成 会从指定的 [Radarr](https://radarr.video/) 实例拉取数据。
您的 API 密钥可以在 Radarr Web UI 的 Settings > General 中找到。

## 配置

要将 Radarr service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=radarr)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=radarr) 按钮。

- 搜索 **Radarr** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 集成实体

### 二进制传感器（binary sensor）

- **Health**：显示 Radarr 实例是否健康。如果 Radarr 无法与任何已启用的下载客户端通信，或者没有可用于 RSS 订阅或搜索的索引器，则判定存在问题。

### 日历

还会创建一个 日历 实体，用于指示发布日期和发布类型，例如影院（Cinemas）、数字（Digital）或实体（Physical）。

会创建一个日历实体，用于指示发布日期和发布类型，例如影院（Cinemas）、数字（Digital）或实体（Physical）。

### 传感器

- **Disk space**：显示 Radarr 可用的磁盘空间（以 GB 为单位）。会为 Radarr 中配置的每个存储路径创建一个单独的传感器（例如：`sensor.radarr_disk_space_movies`）。
- **Movies**：显示 Radarr 数据库中的电影数量。（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
- **Queue**：下载队列中的电影数量。（默认禁用）
- **Start time**：Radarr 上次重启的时间。（默认禁用）

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
