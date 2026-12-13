---
title: International Space Station (ISS)
ha_release: 0.36
ha_domain: iss
ha_integration_type: service
ha_category:
  - Flights
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@DurgNomis-drol'
ha_platforms:
  - sensor
description: 显示国际空间站的位置以及太空中的人数 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# International Space Station (ISS)

**国际空间站（ISS）**集成使用
[Open Notify API](http://open-notify.org/Open-Notify-API/ISS-Location-Now/)
来告诉你空间站当前的位置。

它还会告诉你太空中目前有多少人。

## 配置

要将 International Space Station (ISS) service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=iss)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=iss) 按钮。

- 搜索 **International Space Station (ISS)** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

:::note
如果你在此集成的选项中启用“在地图上显示”，那么位置属性将被命名为
`latitude` 和 `longitude`。位置属性的默认名称是
`lat` 和 `long`，以避免在地图上显示它们。
:::
