---
title: Hong Kong Observatory
ha_release: 2024.2
ha_domain: hko
ha_integration_type: service
ha_category:
  - Forecasts
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@MisterCommand'
ha_platforms:
  - weather
description: 关于如何将香港天文台（HKO）开放数据 API 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Hong Kong Observatory

**香港天文台**（Hong Kong Observatory）集成 会从香港天文台的[开放数据 API](https://www.hko.gov.hk/en/abouthko/opendata_intro.htm) 获取香港特别行政区的气象数据。

目前 Home Assistant 支持以下平台：

- [天气](#weather-platform)

它会显示您所选位置的天气情况以及香港的 5 天天气预报。

## 配置

要将 Hong Kong Observatory service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hko)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=hko) 按钮。

- 搜索 **Hong Kong Observatory** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
