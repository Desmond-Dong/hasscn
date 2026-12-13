---
title: Snapcast
ha_release: 0.13
ha_domain: snapcast
ha_integration_type: hub
ha_category:
  - Speakers & audio
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@luar123'
ha_platforms:
  - media_player
description: 将 Snapcast 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Snapcast

**Snapcast** 集成 集成允许你从 Home Assistant 控制 [Snapcast](https://github.com/badaix/snapcast)。

## 配置

要将 Snapcast hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=snapcast)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=snapcast) 按钮。

- 搜索 **Snapcast** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 播放控制

Snapcast 媒体播放器实体可以为提供当前所选 Snapcast 流的播放器公开播放控制。

当流配置了 Snapcast 控制插件（例如 `meta_mopidy.py` 或 `meta_mpd.py`）时，Home Assistant 可以提供该流所支持的播放控制。根据播放器的不同，这些控制可能包括播放、暂停、停止、下一曲和上一曲。

不支持播放控制的流将继续提供标准的 Snapcast 音量、音源选择和分组控制。

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
