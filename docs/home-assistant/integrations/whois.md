---
title: Whois
ha_release: 0.57
ha_domain: whois
ha_integration_type: service
ha_category:
  - Monitoring
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@frenck'
ha_platforms:
  - diagnostics
  - sensor
description: 关于如何在 Home Assistant 中集成 WHOIS 查询传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Whois

**Whois** 集成 允许您对所拥有的域名执行每日 WHOIS 查询。这为您提供诸如 `expiration_date`、`name_servers` 和 `registrar` 详细信息等内容。

## 配置

要将 Whois service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=whois)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=whois) 按钮。

- 搜索 **Whois** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
