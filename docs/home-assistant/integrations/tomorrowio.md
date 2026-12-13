---
title: Tomorrow.io
ha_release: 2022.4
ha_domain: tomorrowio
ha_integration_type: service
ha_category:
  - Forecasts
  - Air quality & pollen
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@raman325'
  - '@lymanepp'
ha_platforms:
  - diagnostics
  - sensor
  - weather
description: 将 Tomorrow.io 天气和空气质量 API 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Tomorrow.io

**Tomorrow.io** 集成 允许您从 [Tomorrow.io API](https://www.tomorrow.io/weather-api/) 获取天气、空气质量、花粉和火灾信息。

## 获取 API 密钥

您可以通过注册 [Tomorrow.io](https://www.tomorrow.io/weather-api/) 获取免费的 API 密钥。该集成假定您的 API 密钥关联的是免费的 Tomorrow.io 账户。免费账户包含有限数量的每日 API 请求，且包含的每日 API 请求数量因账户而异。请登录 Tomorrow.io 查看您的账户包含的每日 API 请求数量。

刷新间隔默认设置为与每日 100 次 API 请求限制的账户兼容的时间段，该集成应使用大约 90% 的可用每日请求。

使用免费账户时，Tomorrow.io 提供的信息仅限于 [Core 层](https://docs.tomorrow.io/reference/data-layers-core)。它不包含空气质量层或其他层。检索这些层需要付费的 Tomorrow.io 账户。

## 预报

每个位置都有一个天气 实体，提供以下预报：

- **每日**：未来 14 天，来自类型为 `daily` 的 [`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/) 动作。
- **每小时**：未来 24 小时，来自类型为 `hourly` 的 [`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/) 动作。
- **临近预报（Nowcast）**：最多 30 个间隔，每个间隔为 1 到 60 分钟（取决于位置的设置），来自 [`tomorrowio.get_minute_forecast`](/home-assistant/actions/tomorrowio.get_minute_forecast/) 动作。

在 Home Assistant 2023.9 之前设置的位置还可以拥有单独的每小时和临近预报天气实体。它们提供与主实体相同的预报。

## 配置

要将 Tomorrow.io service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tomorrowio)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tomorrowio) 按钮。

- 搜索 **Tomorrow.io** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`API key`**：您的 Tomorrow.io API 密钥。

该集成为每个 API 密钥创建一个条目。您想要获取天气和空气质量数据的地点将作为位置添加到该条目中。

:::note
如果您在此版本之前设置了 Tomorrow.io，您现有的条目将自动迁移：共享同一 API 密钥的位置会被归入一个条目，其实体、设备和历史记录都会保留。
:::

## 添加位置

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择 **Tomorrow.io** 集成。
2. 选择 **添加位置**。
3. 输入名称并在地图上选择位置。
4. 可选择调整 **NowCast 预报间隔分钟数**（1、5、15、30 或 60），它设置 [`tomorrowio.get_minute_forecast`](/home-assistant/actions/tomorrowio.get_minute_forecast/) 动作返回的预报的间隔长度。

### 更改位置

要更改位置的名称、坐标或 NowCast 时间步长，请选择位置旁边的三点菜单，然后选择 **重新配置位置**。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 数据更新

一个 API 密钥的所有位置会在一个周期内一起 轮询。轮询间隔根据您账户的每日请求限制和已配置位置的数量计算，使使用量保持在可用每日请求的大约 90%。

`weather.get_forecasts` 和 `tomorrowio.get_minute_forecast` 动作返回最新更新的数据，不会使用任何 API 请求。
