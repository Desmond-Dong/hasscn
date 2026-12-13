---
title: Mill
ha_release: 0.81
ha_domain: mill
ha_category:
  - Thermostats & heating
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@danielhiversen'
ha_platforms:
  - climate
  - number
  - sensor
description: 将 Mill 加热器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Mill

将 Mill 加热器集成到 Home Assistant。

## 配置

要将 Mill integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mill)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mill) 按钮。

- 搜索 **Mill** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

您可以将其配置为云端访问或本地访问。
本地访问需要第三代（Generation 3）加热器（2021 年秋季起销售）。
数字实体（number entity）可以配置加热器的最大功率。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
