---
title: CPU Speed
ha_release: pre 0.7
ha_domain: cpuspeed
ha_integration_type: device
ha_category:
  - Monitoring
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@fabaff'
ha_platforms:
  - diagnostics
  - sensor
description: 如何在 Home Assistant 中集成 CPU 速度的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# CPU Speed

**CPU 速度** 集成 允许您监控当前的 CPU 速度。

## 配置

要将 CPU Speed device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cpuspeed)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=cpuspeed) 按钮。

- 搜索 **CPU Speed** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 已知问题与限制

并非所有 CPU 都受支持。例如，某些 [ARM CPU](https://github.com/workhorsy/py-cpuinfo/#cpu-support) 已知无法与此集成配合使用。
