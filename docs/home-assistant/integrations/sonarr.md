---
title: Sonarr
ha_release: 0.34
ha_domain: sonarr
ha_integration_type: service
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@ctalkington'
ha_platforms:
  - calendar
  - diagnostics
  - sensor
description: 将 Sonarr 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Sonarr

**Sonarr** 集成 集成会从指定的 [Sonarr](https://sonarr.tv/) 实例中获取数据。

## 配置

要将 Sonarr service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sonarr)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=sonarr) 按钮。

- 搜索 **Sonarr** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`URL`**：你的 Sonarr 实例的 URL，包括端口号和基础路径（如适用），例如 `http://localhost:8989` 或 `http://192.168.1.100:8989/sonarr`。
- **`API Key`**：你的 Sonarr API 密钥。要找到它，请打开 Sonarr 网页界面并前往 **Settings**（设置）> **General**（常规）。API 密钥列在 **Security**（安全）部分下。

## 日历

系统会创建一个 日历 实体，显示即将播出的剧集。每个事件的标题包含剧集名称、季数和集数以及单集标题，例如 `Bob's Burgers - S04E11 - Easy Com-mercial, Easy Go-mercial`。事件的时间根据单集的播出时间和剧集的时长来确定。

## 传感器

Sonarr 集成将添加以下传感器：

- **Upcoming（即将播出）**：即将播出的剧集数量。
- **Commands（命令）**：正在运行的命令数量。（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
- **Disk space（磁盘空间）**：可用磁盘空间（以 GB 为单位）。（默认禁用）
- **Queue（队列）**：下载队列中的剧集数量。（默认禁用）
- **Shows（剧集）**：Sonarr 中的剧集数量。（默认禁用）
- **Wanted（缺失）**：仍缺失的剧集数量。（默认禁用）

这些传感器提供汇总计数。有关每个项目的详细信息（例如剧集详情或下载进度），请使用下文所述的相应 动作 动作。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
