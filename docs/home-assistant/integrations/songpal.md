---
title: Sony Songpal
ha_release: 0.65
ha_domain: songpal
ha_integration_type: device
ha_category:
  - Speakers & audio
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@rytilahti'
  - '@shenxn'
ha_platforms:
  - media_player
description: 将 Sony Songpal 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Sony Songpal

**Sony Songpal** 集成 允许您从 Home Assistant 控制 Sony 的 Songpal（"[Audio Control API](https://developer.sony.com/develop/audio-control-api/)"）兼容设备，例如回音壁、AV 功放和无线音箱。

尽管该 API 官方仅支持少数几款设备（HT-ST5000、HT-MT500、HT-CT800、SRS-ZR5 和 STR-DN1080），但已确认它也可以在其他设备上使用。Sony Songpal 网站上的[支持设备列表](https://vssupport.sony.net/en_ww/device.html)列出了可能与该平台兼容的设备。

如果该平台可以在您未列出的设备上使用，或者您遇到了错误，请随时[向上游报告](https://github.com/rytilahti/python-songpal)。

一些注意事项：

- 必须启用快速启动模式才能打开设备。
- 目前仅支持一个输出端子，也就是说，音量控制仅对后端库报告的第一个音量控制器有效。
- 某些设备（例如 HT-XT3）无法正确支持逐步降低音量。
- 欢迎您改进可用的动作！

## 配置

要将 Sony Songpal device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=songpal)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=songpal) 按钮。

- 搜索 **Sony Songpal** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

请参阅 [python-songpal 的文档](https://github.com/rytilahti/python-songpal#locating-the-endpoint)了解如何获取您的 API 端点。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

除此之外，Sony Songpal 设备还支持通用的[媒体播放器动作](/home-assistant/integrations/media_player/#list-of-actions)。
