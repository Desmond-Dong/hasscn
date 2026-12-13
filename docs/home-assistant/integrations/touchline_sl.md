---
title: Roth Touchline SL
ha_release: 2024.9
ha_domain: touchline_sl
ha_integration_type: hub
ha_category:
  - Thermostats & heating
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@jnsgruk'
ha_platforms:
  - climate
  - sensor
description: 关于如何在 Home Assistant 中集成 Roth Touchline SL 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Roth Touchline SL

**Roth Touchline SL** 集成 集成（integration）可让您控制 [Roth Touchline SL](https://www.roth-uk.com/products/control-systems/roth-touchliner-sl-wireless-system) 地暖系统。

## 前提条件

您必须已在 [Roth Touchline SL 仪表盘](https://roth-touchlinesl.com/login) 注册账户。

## 配置

要将 Roth Touchline SL hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=touchline_sl)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=touchline_sl) 按钮。

- 搜索 **Roth Touchline SL** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 实体

### Climate

该集成会将每个 Roth Touchline SL 区域（zone）呈现为一个 climate 实体（entity），它可以：

- 显示当前温度
- 显示当前湿度
- 显示该区域正在主动加热或制冷的时间。
- 设置目标温度
- 使用 Home Assistant climate 实体预设将其分配给已配置的“全局计划”（Global Schedule）。

### 传感器

对于每个区域，该集成会公开以下诊断传感器：

| 传感器 | 描述 |
|--------|-------------|
| 电池 | 无线恒温器的电池电量。有线恒温器会将此传感器报告为未知。 |
