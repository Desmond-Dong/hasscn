---
title: UptimeRobot
ha_release: 0.72
ha_domain: uptimerobot
ha_integration_type: service
ha_category:
  - Monitoring
ha_iot_class: Cloud Polling
ha_quality_scale: platinum
ha_config_flow: true
ha_codeowners:
  - '@ludeeus'
  - '@chemelli74'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
  - switch
description: 在 Home Assistant 中设置 UptimeRobot 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# UptimeRobot

**UptimeRobot** 集成 提供实体（entity），用于从您在 [UptimeRobot]( https://uptimerobot.com) 上的账户获取所有监控项的状态。

## 配置

要将 UptimeRobot service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=uptimerobot)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=uptimerobot) 按钮。

- 搜索 **UptimeRobot** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

要获取您的 API 密钥，请前往 UptimeRobot 网站上的 [My Settings](https://old.uptimerobot.com/dashboard#mySettings)，在页面底部您会找到您的“Main API Key”。

所有数据都将从 [UptimeRobot](https://uptimerobot.com) 获取。
