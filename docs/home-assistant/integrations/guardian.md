---
title: Elexa Guardian
ha_release: 0.111
ha_domain: guardian
ha_integration_type: device
ha_category:
  - Meters & leak detection
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@bachya'
ha_platforms:
  - binary_sensor
  - button
  - diagnostics
  - sensor
  - switch
  - valve
description: 如何将 Guardian 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Elexa Guardian

**Elexa Guardian** 集成 集成将 [Elexa Guardian 水阀控制器](https://getguardian.com) 接入 Home Assistant。

目前 Home Assistant 支持以下设备类型：

- **二进制传感器（binary sensor）**：报告板载漏水检测器和接入点的状态
- **按钮（button）**：添加各种配置控制
- **传感器（sensor）**：报告设备检测到的温度和运行时间
- **开关（switch）**：允许您启用和禁用板载接入点
- **阀门（valve）**：允许您打开和关闭阀门

## 配置

要将 Elexa Guardian device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=guardian)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=guardian) 按钮。

- 搜索 **Elexa Guardian** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

:::note
并非所有 Guardian 阀门控制器固件都支持所有动作（action）。
在提交与动作无法正常工作相关的错误报告之前，请确保已将阀门控制器升级到最新固件。
:::

## 配对传感器说明

当配对传感器首次添加到阀门控制器时，它的多个属性（如 `battery` 和 `temperature`）可能会返回不准确或无意义的值。这是因为传感器从未向阀门控制器发送过数据，可以通过移动传感器（使其发出蜂鸣声，表示数据已发送到阀门控制器）来解决。
