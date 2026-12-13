---
title: Duotecno
ha_release: 2023.8
ha_domain: duotecno
ha_integration_type: hub
ha_category:
  - Building automation
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@cereal2nd'
ha_platforms:
  - binary_sensor
  - climate
  - cover
  - light
  - switch
description: 访问并控制您的 Duotecno 节点。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Duotecno

**Duotecno** 集成 可用于在 Home Assistant 中控制 [Duotecno](https://www.duotecno.be/) 节点。

Home Assistant 目前支持以下设备类型：

- 气候
- 窗帘
- 灯光
- 开关

## 配置

要将 Duotecno hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=duotecno)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=duotecno) 按钮。

- 搜索 **Duotecno** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

所需信息是连接到您的 Smart Box 的连接信息。
