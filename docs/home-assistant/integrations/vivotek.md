---
title: VIVOTEK
ha_release: 0.99
ha_domain: vivotek
ha_integration_type: device
ha_category:
  - Cameras
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@HarlemSquirrel'
ha_platforms:
  - camera
description: 关于如何在 Home Assistant 中集成 VIVOTEK 摄像头的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# VIVOTEK

**VIVOTEK** 集成 允许您将 VIVOTEK 网络摄像头集成到 Home Assistant 中。

Home Assistant 将通过其服务器提供图像，使您可以在网络外部查看您的网络摄像头。端点为 `/api/camera_proxy/camera.[name]`。

## 配置

要将 VIVOTEK device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vivotek)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=vivotek) 按钮。

- 搜索 **VIVOTEK** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`ip_address`**：摄像头的 IP 地址，例如 `192.168.1.2`。
- **`port`**：端口号。
- **`name`**：摄像头的名称。
- **`username`**：访问摄像头的用户名。
- **`password`**：访问摄像头的密码。
- **`authentication`**：验证请求的类型，使用 `basic` 或 `digest`。
- **`security_level`**：访问摄像头的用户的安全级别。可以是 `admin` 或 `viewer`。
- **`ssl`**：启用或禁用 SSL。设置为 false 以使用仅支持 HTTP 的摄像头。
- **`verify_ssl`**：启用或禁用 SSL 证书验证。设置为 false 以使用仅支持 HTTP 的摄像头，或者您拥有自签名 SSL 证书且尚未安装 CA 证书以启用验证。
- **`framerate`**：视频流的每秒帧数（FPS）。可能会对网络造成大量流量和/或对摄像头造成沉重负载。
- **`stream_path`**：此参数允许您覆盖视频流路径。默认值为 `live.sdp`。

## 在自动化中使用 VIVOTEK 摄像头

VIVOTEK 提供摄像头实体（entity）。要在自动化或脚本中使用 VIVOTEK 摄像头，请使用共享的摄像头动作之一，并选择您的 VIVOTEK 摄像头作为目标。

要在自动化或脚本中使用摄像头动作：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的内容。在 **By target** 下，选择您的 VIVOTEK 摄像头。
6. 从该目标显示的动作中，选择您要使用的摄像头动作。
7. 设置所需的字段（如有）。
8. 选择 **Save**。

支持的摄像头动作包括 [**Enable camera motion detection**](/home-assistant/actions/camera.enable_motion_detection/)、[**Disable camera motion detection**](/home-assistant/actions/camera.disable_motion_detection/)、[**Take camera snapshot**](/home-assistant/actions/camera.snapshot/) 和 [**Play camera stream**](/home-assistant/actions/camera.play_stream/)。

对于 VIVOTEK 摄像头，移动侦测动作会启用或禁用摄像头上配置的第一个事件。
