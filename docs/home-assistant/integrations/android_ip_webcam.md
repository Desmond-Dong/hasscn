---
title: Android IP Webcam
ha_release: 0.40
ha_domain: android_ip_webcam
ha_integration_type: device
ha_category:
  - Cameras
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@engrbm87'
ha_platforms:
  - binary_sensor
  - camera
  - sensor
  - switch
description: 将 Android 设备作为 IP 网络摄像头连接到 Home Assistant 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Android IP Webcam

**Android IP Webcam** 集成 与 Android IP Webcam 连接，可将任何 Android 手机或平板电脑变成具有多种查看选项的网络摄像头。

该 集成 被设置为 MJPEG 摄像头，所有设置都以开关形式置于 Home Assistant 中。你还可以集成该应用所暴露的传感器。如果你有多部手机，可以在一个列表中使用所有选项。

目前 Home Assistant 中支持以下 设备 类型：

- 二元传感器
- 摄像头
- 传感器
- 开关

## 设置

下载 [Android IP Webcam 应用](https://play.google.com/store/apps/details?id=com.pas.webcam) 并启动该应用。当你按下“Start Server”时，它将开始从你的手机传输视频，设备的 IP 地址将显示在屏幕上。

## 配置

要将 Android IP Webcam device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=android_ip_webcam)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=android_ip_webcam) 按钮。

- 搜索 **Android IP Webcam** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

:::note
如果你希望在 Home Assistant 中查看传感器状态，需要在 Android 应用中启用日志记录（`Data logging` > `Enable data logging`）。在此启用之前，传感器 的 状态 会保持为 `unknown`。
:::
