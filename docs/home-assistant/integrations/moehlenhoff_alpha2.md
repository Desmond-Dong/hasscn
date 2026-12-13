---
title: Möhlenhoff Alpha 2
ha_release: 2022.3
ha_domain: moehlenhoff_alpha2
ha_integration_type: hub
ha_category:
  - Thermostats & heating
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@j-a-n'
ha_platforms:
  - binary_sensor
  - button
  - climate
  - sensor
description: 将 Möhlenhoff Alpha 2 温度控制系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Möhlenhoff Alpha 2

**Möhlenhoff Alpha 2** 集成 集成允许您控制 [Möhlenhoff Alpha 2](https://dev.moehlenhoff.de/en/products/room-by-room-control/oem-alpha-2-system)

温度控制系统。

## 前提条件

请确保基站已开启并连接到您的本地网络。

## 配置

要将 Möhlenhoff Alpha 2 hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=moehlenhoff_alpha2)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=moehlenhoff_alpha2) 按钮。

- 搜索 **Möhlenhoff Alpha 2** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 恒温器（Climate）

恒温器（climate）平台提供当前温度和目标温度信息、HVAC 模式和预设模式。

系统会为每个区域创建一个恒温器实体（entity）。实体名称取自 Alpha 2 基站中定义的供暖区域名称。

状态每 60 秒从基站轮询一次。

在 Home Assistant 中更改温度后，您的房间控制单元可能需要长达 10 分钟才能显示这些更改。

### 动作

此集成支持以下动作（参见 [Climate](/home-assistant/integrations/climate/)）。

- [`set_temperature`](/home-assistant/integrations/climate/#action-set-temperature)
- [`set_hvac_mode`](/home-assistant/integrations/climate/#action-set-hvac-mode)
  - `heat` 为制热模式
  - `cool` 为制冷模式
- [`set_preset_mode`](/home-assistant/integrations/climate/#action-set-preset-mode)
  - `auto` 启用基于日程的运行方式
  - `day` 启用白天模式
  - `night` 启用夜间模式
