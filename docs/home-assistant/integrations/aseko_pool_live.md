---
title: Aseko Pool Live
ha_release: 2022.2
ha_domain: aseko_pool_live
ha_integration_type: hub
ha_category:
  - Pools & spas
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@milanmeu'
ha_platforms:
  - binary_sensor
  - sensor
description: 有关如何在 Home Assistant 中集成 Aseko ASIN AQUA 加药系统的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Aseko Pool Live

**Aseko Pool Live** 集成允许您监控您的 Aseko ASIN Aqua 加药系统和 Aseko ASIN Pool 控制器。

该集成与 ASIN AQUA Net 和 ASIN AQUA Home 完全兼容。

如果您使用的是 ASIN AQUA Oxygen、Home、Salt 或 Profi 加药系统，而在 Home Assistant 中并未列出所有探头，请[在 GitHub 上提交 issue](https://github.com/home-assistant/core/issues/new?template=bug_report.yml&title=Add%20support%20for%20ASIN%20AQUA%20[your%20device%20model])，并附上您序列号的前 8 位数字，以便让您的设备型号与 Home Assistant 完全兼容。

## 配置

要将 Aseko Pool Live hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aseko_pool_live)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=aseko_pool_live) 按钮。

- 搜索 **Aseko Pool Live** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
