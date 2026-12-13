---
title: Wyoming Protocol
ha_release: 2023.5
ha_domain: wyoming
ha_integration_type: service
ha_category:
  - Speech
  - Voice assistants
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@synesthesiam'
ha_platforms:
  - assist_satellite
  - binary_sensor
  - conversation
  - diagnostics
  - number
  - select
  - stt
  - switch
  - tts
  - wake_word
description: 将远程语音服务连接到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Wyoming Protocol

**Wyoming** 集成 集成使用[小型协议](https://github.com/rhasspy/rhasspy3/blob/master/docs/wyoming.md)将外部语音服务连接到 Home Assistant。这使 [Assist](/home-assistant/voice_control/) 能够使用多种本地[语音转文本](/home-assistant/integrations/stt/)、[文本转语音](/home-assistant/integrations/tts/)和[唤醒词检测](/home-assistant/integrations/wake_word/)系统，例如：

- Speech-to-Phrase [![Open **Add-on** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/)
- Whisper [![Open **Add-on** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/)
- Piper [![Open **Add-on** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/)
- openWakeWord [![Open **Add-on** in your Home Assistant instance.](https://my.home-assistant.io/badges/supervisor_addon.svg)](https://my.home-assistant.io/redirect/supervisor_addon/)

## 安装本地语音管道

Home Assistant 的 Wyoming、Piper 和 Whisper 应用（以前称为附加组件（add-on））用于创建完全本地的语音管道。要了解如何操作，请按照[安装本地语音管道](/home-assistant/voice_control/voice_remote_local_assistant/)中的步骤进行。

## 连接外部 Wyoming 服务

Wyoming 服务可以在本地网络中的另一台设备上运行。这对于资源密集型服务（如 Whisper）非常有用，可以让语音转文本处理在更强大的计算机上运行，而 Home Assistant 运行在另一台设备上。

要连接运行在另一台设备上的服务，请添加 **Wyoming Protocol** 集成，并输入该 Wyoming 服务的主机名或 IP 地址和端口。

## 配置

要将 Wyoming Protocol service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wyoming)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=wyoming) 按钮。

- 搜索 **Wyoming Protocol** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
