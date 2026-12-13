---
title: ReCollect Waste
ha_release: 0.87
ha_domain: recollect_waste
ha_integration_type: service
ha_category:
  - Local services
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@bachya'
ha_platforms:
  - calendar
  - diagnostics
  - sensor
description: 在 Home Assistant 中设置 ReCollect Waste 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# ReCollect Waste

**ReCollect Waste** 集成 集成允许您从 [ReCollect Waste](https://recollect.net/waste-haulers/) 跟踪下一次预定的垃圾收集时间以及垃圾类型。

要使用此集成，您必须知道您的 ReCollect Place ID 和 Service ID。通常，使用 ReCollect 的城市/市政当局会提供一种订阅包含收集日期的日历的方式。如果您查看该日历的 iCal URL，Place ID 和 Service ID 就嵌入在其中：

```text
webcal://recollect.a.ssl.fastly.net/api/places/PLACE_ID/services/SERVICE_ID/events.en-US.ics
```

从 ReCollect Waste 拉取数据的默认频率是每天一次（86400 秒）。

:::warning
ReCollect Waste 传感器使用 ReCollect API <strong>URL</strong> 来获取数据，而不是 ReCollect 的官方 API。请自行承担使用风险。
:::

## 配置

要将 ReCollect Waste service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=recollect_waste)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=recollect_waste) 按钮。

- 搜索 **ReCollect Waste** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
