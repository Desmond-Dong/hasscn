---
title: Open Exchange Rates
ha_release: 0.23
ha_domain: openexchangerates
ha_integration_type: service
ha_category:
  - Finance
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@MartinHjelmare'
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中集成来自 https://openexchangerates.org 的汇率的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Open Exchange Rates

**Open Exchange Rates** 集成 将向您显示来自 [Open Exchange Rates](https://openexchangerates.org) 的当前汇率，该服务为 [170 种货币](https://openexchangerates.org/currencies) 提供实时汇率。免费账户仅支持以 USD 作为基准货币，每月允许 1000 次请求，并且每小时更新一次。

请[在此](https://openexchangerates.org/signup)获取您的 API 密钥。

## 配置

要将 Open Exchange Rates service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=openexchangerates)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=openexchangerates) 按钮。

- 搜索 **Open Exchange Rates** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
