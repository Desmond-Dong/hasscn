---
title: Canary
ha_release: 0.60
ha_domain: canary
ha_integration_type: hub
ha_category:
  - Cameras
  - Alarm systems
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_platforms:
  - alarm_control_panel
  - camera
  - sensor
description: 将您的 Canary 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Canary

**Canary** 集成 允许您将 [Canary](https://canary.is) 设备集成到 Home Assistant 中。

目前 Home Assistant 支持以下设备类型：

- 报警
- [摄像头](#camera)
- [传感器](#sensor)

## 配置

要将 Canary hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=canary)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=canary) 按钮。

- 搜索 **Canary** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

加载后，您的前端将拥有以下实体：

- 每个摄像头一个由移动触发的摄像头图像。
- 每个位置一个报警控制面板。
- 每个摄像头一个报告温度的传感器。
- 每个摄像头一个报告湿度的传感器。
- 每个摄像头一个报告空气质量的传感器。

## 摄像头

`canary` 摄像头平台允许您在 Home Assistant 中观看 [Canary](https://canary.is) 摄像头的实时视频流。这需要已配置 [`ffmpeg` 集成](/home-assistant/integrations/ffmpeg/)。

设置好 [Canary 集成](/home-assistant/integrations/canary/)后，您的 [Canary](https://canary.is) 摄像头应会自动显示。

## 传感器

`canary` 传感器平台允许您将 [Canary](https://canary.is) 设备的传感器集成到 Home Assistant 中。

要将 `canary` 传感器添加到您的安装中，请按照上述说明操作。

加载后，您将看到以下传感器：

- 每个摄像头一个报告温度的传感器。
- 每个摄像头一个报告湿度的传感器。
- 每个摄像头一个报告空气质量的传感器。
