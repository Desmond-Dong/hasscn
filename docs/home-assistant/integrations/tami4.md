---
title: Tami4 Edge / Edge+
ha_release: 2023.11
ha_domain: tami4
ha_integration_type: device
ha_category:
  - Water treatment
  - Cooking
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@Guy293'
ha_platforms:
  - button
  - sensor
description: Tami4 Edge 集成 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Tami4 Edge / Edge+

**Tami4 Edge** 集成 让您可以在 Home Assistant 中控制和监测 [Strauss 的 Tami4 Edge / Edge+](https://www.tami4.co.il/tami4edge-collection) 设备。

您可以烧水并获取滤芯 / UV（紫外线）信息，例如何时需要更换它们。
此外，您的所有个人饮品都会以按钮的形式提供，供您使用。

您只需确认在 Edge 应用账户中注册的手机号码，即可轻松配对您的设备。

## 前提条件

- Strauss 的 Tami4 Edge / Edge+ 设备
- Tami4 Edge 账户和应用
- 已在您的 Edge 应用账户中注册手机号码

## 配置

要将 Tami4 Edge / Edge+ device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tami4)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tami4) 按钮。

- 搜索 **Tami4 Edge / Edge+** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 实体

Tami4 Edge 集成提供以下实体。

### 按钮

- **烧水**：选择此按钮开始烧水。
- **制作饮品**：选择此按钮开始制作饮品。每个预定义的饮品都有一个对应的按钮。

### 传感器

**UV 即将更换**：UV 灯需要更换的日期。
**UV 已安装**：UV 灯的安装日期。
**滤芯即将更换**：滤芯需要更换的日期。
**滤芯已安装**：滤芯的安装日期。
**滤芯过滤水量**：当前已安装的滤芯所过滤的水量（以升为单位）。
