---
title: MJPEG IP Camera
ha_release: pre 0.7
ha_domain: mjpeg
ha_category:
  - Cameras
ha_iot_class: Local Push
ha_config_flow: true
ha_platforms:
  - camera
description: 关于如何在 Home Assistant 中集成 IP 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# MJPEG IP Camera

**MJPEG IP Camera** 集成 集成允许您将支持以 MJPEG（Motion JPEG）流式传输视频的 IP 摄像头集成到 Home Assistant 中。

## 前提条件

要使用此集成，您至少需要知道摄像头的视频流 URL。如果您不知道，可以尝试在 [iSpy Camera Connection Database](https://www.ispyconnect.com/cameras) 中查找。

## 配置

要将 MJPEG IP Camera integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mjpeg)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=mjpeg) 按钮。

- 搜索 **MJPEG IP Camera** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`MJPEG URL`**：摄像头提供视频的 URL，例如 `http://192.168.1.21:2112/`
- **`Still Image URL`**：缩略图图片的 URL（如果摄像头支持该功能）。
- **`Username`**：访问摄像头的用户名。
- **`Password`**：访问摄像头的密码。
- **`Verify SSL`**：验证此摄像头的 SSL 证书。

此集成同时支持基本认证（basic）和摘要认证（digest），当使用用户名和密码时会自动检测使用哪种方式。

## MJPEG 和静态图片 URL 示例

- Blue Iris Cameras / Blue Iris Server:
  - MJPEG URL: `http://IP:PORT/mjpg/CAMERASHORTNAME/video.mjpeg`
  - Still Image URL: `http://IP:PORT/image/CAMERASHORTNAME`

- D-Link DCS-930L Wireless N 网络摄像头:
  - MJPEG URL: `http://IP/video/mjpg.cgi`
  - Still Image URL: `http://IP/image.jpg`

- D-Link DCS-933L Wireless N 网络摄像头:
  - MJPEG URL: `http://IP:PORT/video/mjpg.cgi`
  - Still Image URL: `http://IP:PORT/image/jpeg.cgi`

- OctoPrint (OctoPi):
  - MJPEG URL: `http://IP/webcam/?action=stream`
  - Still Image URL: `http://IP/webcam/?action=snapshot`

- 旧版 Foscam / wanscam
  - MJPEG URL: `http://IP:PORT/videostream.cgi`（640x480 分辨率请添加 `?resolution=32`，320x240 分辨率请添加 `?resolution=8`）
  - Still Image URL: `http://IP:PORT/snapshot.cgi`
