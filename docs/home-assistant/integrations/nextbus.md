---
title: NextBus
ha_release: 0.93
ha_domain: nextbus
ha_integration_type: service
ha_category:
  - Public transport
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@vividboarder'
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中使用 NextBus 公共交通数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# NextBus

**NextBus** 集成 将为您提供公共交通车站/站点的下一班发车时间及相关数据。数据来自 [Umo](https://rider.umoiq.com)，它为多个交通管理机构提供实时公共交通数据。

## 配置

要将 NextBus service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nextbus)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=nextbus) 按钮。

- 搜索 **NextBus** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
