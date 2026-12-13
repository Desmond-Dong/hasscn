---
title: LaCrosse View
ha_release: 2022.9
ha_domain: lacrosse_view
ha_integration_type: hub
ha_category:
  - Temperature & humidity
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@IceBotYT'
ha_platforms:
  - diagnostics
  - sensor
description: 获取 LaCrosse View 连接传感器的数据 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LaCrosse View

[**LaCrosse View**](https://www.lacrossetechnology.com/pages/la-crosse-view) 是 LaCrosse Technology 提供的服务，可用于访问 LaCrosse 传感器。

在欧洲，它也以 [**TFA View**](https://www.tfa-dostmann.de/en/produkte/weather-stations/wifi-weather-stations/) 的形式提供。

:::tip
如果您在寻找 [**Jeelink LaCrosse 传感器**](/home-assistant/integrations/lacrosse) 的集成，可以在[**这里**](/home-assistant/integrations/lacrosse)找到该集成。
:::

## 配置

要将 LaCrosse View hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lacrosse_view)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lacrosse_view) 按钮。

- 搜索 **LaCrosse View** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的传感器

[**此页面**](https://www.lacrossetechnology.com/collections/lacrosse-view-connected)上的所有传感器均受此集成支持。
