---
title: Generic Camera
ha_release: pre 0.7
ha_domain: generic
ha_integration_type: device
ha_category:
  - Cameras
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@davet2001'
ha_platforms:
  - camera
  - diagnostics
description: 关于如何在 Home Assistant 中集成 IP 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Generic Camera

**Generic Camera** 集成允许您将任何 IP 摄像头或其他 URL 集成到 Home Assistant 中。可以使用模板动态生成 URL。

Home Assistant 将通过其服务器提供图像，使您可以在网络外部查看 IP 摄像头。端点为 `/api/camera_proxy/camera.[name]`。

## 配置

要将 Generic Camera device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=generic)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=generic) 按钮。

- 搜索 **Generic Camera** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

您必须在 **Still Image URL** 或 **Stream Source URL** 字段中的至少一个输入 URL，其余字段为可选。

URL 字段中允许使用[模板](/home-assistant/docs/templating/)，可用于根据传感器的状态选择不同的图像或对 URL 进行参数化。模板的有效性和网络访问将在配置步骤中进行检查。

- **`Still Image URL`**：摄像头提供图像的 URL，例如 `http://192.168.1.21:2112/`。可以是[模板](/home-assistant/docs/templating/)。URL 中允许包含用户名和密码，但如果未提供，则在身份验证期间将使用 `Username` 和 `Password` 设置。必须提供 still_image_url 或 stream_source 中的至少一个。
- **`Stream Source`**：摄像头提供实时视频流的 URL，例如 `rtsp://192.168.1.21:554/`。可以是[模板](/home-assistant/docs/templating/)。URL 中允许包含用户名和密码，但如果未提供，则在身份验证期间将使用 `Username` 和 `Password` 设置。必须提供 still_image_url 或 stream_source 中的至少一个。请注意，没有 still_image_url 的 stream_source 只有在配置了 [stream 集成](/home-assistant/integrations/stream/)的情况下才能使用。
- **`Username`**：访问摄像头的用户名。请注意，这同时适用于 still_image_url 和 stream_source。
- **`Password`**：访问摄像头的密码。请注意，这同时适用于 still_image_url 和 stream_source。
- **`More options`**：重写摄像头的时间戳。这可能有助于解决来自 Wi-Fi 摄像头或某些品牌摄像头（例如 EZVIZ）的播放或崩溃问题。

<p class='img'>
  <a href='/home-assistant/examples/google_maps_card/'>
    <img src='/home-assistant/images/integrations/camera/generic-google-maps.png' alt='Screenshot showing Google Maps integration in Home Assistant front end.'>
    示例：Generic 摄像头平台指向动态 Google 地图图像。
  <img src='/home-assistant/images/integrations/camera/generic-google-maps.png' alt='Screenshot showing Google Maps integration in Home Assistant front end.'>
  示例：Generic 摄像头平台指向动态 Google 地图图像。
</p>

## 示例

在本节中，您可以找到一些如何使用此摄像头平台的实际示例。

### 来自美国国家气象局的天气图

您可以将来自网络的 GIF 显示为静态图像。

- Still Image URL: `https://radar.weather.gov/ridge/standard/CONUS_0.gif`

### 本地图像

您可以使用此平台显示静态图像。只需将图像放在此处：`/config/www/your_image.png`

- Still Image URL: `https://127.0.0.1:8123/local/your_image.png`

### 来自仅支持 HTTP 的摄像头的图像

要访问仅可通过 HTTP 使用的摄像头，您必须关闭 SSL 验证。

- Still Image URL: `http://example.org/your_image.png`

### 实时视频流

要使用 [stream](/home-assistant/integrations/stream/) 集成访问同时具有快照和实时视频流 URL 的摄像头。

- Still Image URL: `http://194.218.96.92/jpg/image.jpg`
- Stream Source: `rtsp://user:pass@194.218.96.92:554`

如果摄像头只有实时视频流 URL 而没有快照 URL，[stream](/home-assistant/integrations/stream/) 集成也可以从实时视频流 URL 生成静态图像。

- Stream Source: `rtsp://user:pass@194.218.96.92:554`

### 摄像头的受保护访问

要访问需要受保护访问才能获取静态图像或实时视频流的摄像头（在我的情况下是 HIK）。

- Still Image URL: `http://192.168.1.100/ISAPI/Streaming/Channels/101/picture`
- Stream Source: `rtsp://USERNAME:PASSWORD@192.168.1.100:554/Streaming/Channels/102`
- Verify SSL: `false`
- Username: `user`
- Password: `pass`
- Authentication: `digest`
