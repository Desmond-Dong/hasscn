---
title: Met Éireann
ha_release: 2021.5
ha_domain: met_eireann
ha_integration_type: service
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@DylanGore'
ha_platforms:
  - weather
description: 如何将 Met Éireann 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Met Éireann

**Met Éireann** 集成 使用 [Met Éireann](https://met.ie)（爱尔兰气象局）的公共天气预报 API，为指定位置提供当前和预报的天气数据。此集成与 Met Éireann 没有任何隶属关系，也未获得其认可。

:::note
Met Éireann API 仅提供爱尔兰、英国以及法国北部一小部分区域的数据。有关具体覆盖范围，请参阅[此处](https://data.gov.ie/dataset/met-eireann-forecast-api/resource/027da6d5-d819-48d1-9b16-331dba169bd1)提供的 API 说明文档。
:::

## 配置

要将 Met Éireann service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=met_eireann)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=met_eireann) 按钮。

- 搜索 **Met Éireann** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 数据许可

Met Éireann 提供的数据采用 Met Éireann 开放数据自定义许可（类似于 Creative Commons CC BY 4.0 许可）。许可摘要和完整许可文本可在[此处](https://data.gov.ie/dataset/met-eireann-forecast-api/resource/027da6d5-d819-48d1-9b16-331dba169bd1)获取。简而言之，如果您在公共互联网上分发、广播或公开 Met Éireann 数据，则必须注明 Met Éireann 的来源，并显示其天气预警。

## 数据变更

对从 API 获取的数据所做的唯一更改，是将天气状况描述映射为 Home Assistant 支持的天气状况。
