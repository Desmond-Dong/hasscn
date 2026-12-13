---
title: Sugar Valley
ha_domain: sugar_valley
ha_integration_type: virtual
ha_supporting_domain: neopool
ha_supporting_integration: NeoPool
ha_release: 2026.12
ha_codeowners:
  - '''@svasek'''
ha_config_flow: true
ha_platforms:
  - binary_sensor
  - button
  - diagnostics
  - light
  - number
  - select
  - sensor
  - switch
  - time
ha_iot_class: Local Polling
description: 使用 NeoPool 集成连接并控制您的 Sugar Valley 泳池控制器 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Sugar Valley

Home Assistant 对 Sugar Valley 设备的支持由
[NeoPool](/home-assistant/integrations/neopool)
集成提供。

Sugar Valley 设备要么是贴牌设备，要么是共享相同通信协议的设备，因此可以通过
[NeoPool](/home-assistant/integrations/neopool)
集成来使用它们。

## 配置

要将 Sugar Valley 集成 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=neopool)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=neopool) 按钮。

- 搜索 **Sugar Valley** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 使用信息

有关如何在 Home Assistant 中使用 Sugar Valley 的更多文档，请参阅
[NeoPool 集成文档页面](/home-assistant/integrations/neopool)。
