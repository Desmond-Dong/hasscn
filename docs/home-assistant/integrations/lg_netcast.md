---
title: LG Netcast
ha_release: 0.20
ha_domain: lg_netcast
ha_integration_type: device
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@Drafteed'
  - '@splinter98'
ha_platforms:
  - media_player
  - remote
description: 如何在 Home Assistant 中集成 LG 电视（Netcast 3.0 和 4.0）的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LG Netcast

**LG Netcast** 集成 集成允许您控制运行 NetCast 3.0（2012 年发布的 LG 智能电视型号）和 NetCast 4.0（2013 年发布的 LG 智能电视型号）的 LG 智能电视。
对于新的 LG webOS 电视，请使用 [LG webOS TV](/home-assistant/integrations/webostv#media-player) 平台。

## 配置

要将 LG Netcast device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lg_netcast)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lg_netcast) 按钮。

- 搜索 **LG Netcast** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 触发器列表

该集成目前尚未提供任何已记录在案的触发器。请参阅[触发器参考](/home-assistant/triggers/)以查看来自其他集成的触发器。

## 遥控器

LG Netcast 集成为每台已配置的电视创建一个媒体播放器实体（entity）和一个遥控器实体。

要从自动化或脚本中切换频道，请使用 [**播放指定媒体**](/home-assistant/actions/media_player.play_media/) 动作，并选择您的 LG Netcast 媒体播放器实体作为目标。将 **媒体内容 ID** 设置为频道号，将 **媒体内容类型** 设置为 `channel`。

要发送遥控器命令，请使用 [Remote](/home-assistant/integrations/remote/) 集成提供的 `remote.send_command` 动作，并选择您的 LG Netcast 遥控器实体作为目标。

### 在自动化中发送遥控命令

要从自动化或脚本中发送遥控命令：

1. 前往 [![Open **Settings** > **Automations & scenes** in your Home Assistant instance.](https://my.home-assistant.io/badges/automations.svg)](https://my.home-assistant.io/redirect/automations/)。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下，选择您的 LG Netcast 遥控器实体。
6. 在该目标显示的动作中，选择 **发送遥控命令**。
7. 输入要发送的 **命令**。
8. 选择 **保存**。

支持的命令包括：

<details>
<summary>完整按键代码列表</summary>

- `APPS`
- `ASPECT_RATIO`
- `AUDIO_DESCRIPTION`
- `AV_MODE`
- `BACK`
- `BLUE`
- `CHANNEL_DOWN`
- `CHANNEL_UP`
- `DASH`
- `DOWN`
- `ENERGY_SAVING`
- `EPG`
- `EXIT`
- `EXTERNAL_INPUT`
- `FAST_FORWARD`
- `FAVORITE_CHANNEL`
- `GREEN`
- `HOME_MENU`
- `LEFT`
- `LIVE_TV`
- `LR_3D`
- `MARK`
- `MUTE_TOGGLE`
- `NUMBER_0`
- `NUMBER_1`
- `NUMBER_2`
- `NUMBER_3`
- `NUMBER_4`
- `NUMBER_5`
- `NUMBER_6`
- `NUMBER_7`
- `NUMBER_8`
- `NUMBER_9`
- `OK`
- `PAUSE`
- `PIP_CHANNEL_DOWN`
- `PIP_CHANNEL_UP`
- `PIP_SECONDARY_VIDEO`
- `PLAY`
- `POWER`
- `PREVIOUS_CHANNEL`
- `PROGRAM_INFORMATION`
- `PROGRAM_LIST`
- `QUICK_MENU`
- `RECORD`
- `RECORDING_LIST`
- `RED`
- `REPEAT`
- `RESERVATION_PROGRAM_LIST`
- `REWIND`
- `RIGHT`
- `SHOW_SUBTITLE`
- `SIMPLINK`
- `SKIP_BACKWARD`
- `SKIP_FORWARD`
- `STOP`
- `SWITCH_VIDEO`
- `TELE_TEXT`
- `TEXT_OPTION`
- `UP`
- `VIDEO_3D`
- `VOLUME_DOWN`
- `VOLUME_UP`
- `YELLOW`

</details>

要打开电视，请使用 [设备被请求打开](/home-assistant/triggers/lg_netcast.turn_on/) 触发器。
