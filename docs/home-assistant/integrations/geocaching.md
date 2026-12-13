---
title: Geocaching
ha_release: 2022.6
ha_domain: geocaching
ha_integration_type: service
ha_category:
  - Gaming
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@Sholofly'
  - '@reinder83'
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中集成 Geocaching 账户的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Geocaching

Geocaching 是一项随时随地都在世界各地进行的现实户外探险活动。要参与其中，玩家需要使用 Geocaching 应用和/或 GPS 设备，导航至巧妙隐藏的、被称为 geocache（地理藏宝点）的容器。

Home Assistant 中的 Geocaching 集成会从您的 [Geocaching.com](https://www.geocaching.com/) 账户中获取数据。

## 配置

要将 Geocaching service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=geocaching)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=geocaching) 按钮。

- 搜索 **Geocaching** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

每个账户可以使用以下传感器：

- 总寻获数
- 总藏匿数
- 收藏点
- 总纪念品数
- 获得的收藏点

## 跟踪藏宝点

要跟踪的藏宝点需要单独添加到 Geocaching 集成中。要添加要跟踪的藏宝点：

1. 前往 **设置** > **设备与服务**。
2. 在 **Geocaching** 集成条目上，选择 [mdi:dots-vertical]。
3. 选择 **添加要跟踪的藏宝点**。
4. 在 **Geocache 代码** 下，输入一个 GC 代码，例如 `GC12345`。
5. 选择 **提交**。

对您想要跟踪的每个藏宝点重复这些步骤。您最多可以跟踪 50 个藏宝点。

每个被跟踪的藏宝点都会作为一个单独的设备添加，并带有以下传感器：

- 寻获日期
- 收藏点
- 藏匿日期

![Authorized Geocaching developer](/home-assistant/images/integrations/geocaching/geocaching_authorized_developer.png) 由 Geocaching HQ 提供支持
