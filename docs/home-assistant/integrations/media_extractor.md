---
title: Media extractor
ha_release: 0.49
ha_domain: media_extractor
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Media & entertainment
ha_iot_class: calculated
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@joostlek'
description: 关于如何将 Media extractor 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Media extractor

**Media extractor** 集成 集成会获取流媒体 URL 并将其发送到媒体播放器实体。如果进行了相应配置，此集成可以提取特定于实体的流。

:::note
Media extractor 不会转码流，它只是尝试查找与请求的查询相匹配的流。
:::

## 配置

要将 Media extractor integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=media_extractor)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=media_extractor) 按钮。

- 搜索 **Media extractor** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 格式查询

该查询可用于选择合适的媒体。
查询示例及说明：

- **bestvideo**：最佳纯视频流
- **best**：最佳视频 + 音频流
- **bestaudio[ext=m4a]**：M4A 格式的最佳音频流
- **worst**：最差视频 + 音频流
- **bestaudio[ext=m4a]/bestaudio[ext=ogg]/bestaudio**：最佳 M4A 音频，否则为最佳 OGG 音频，最后才是任意最佳音频

有关查询的更多信息，请参阅[此处](https://github.com/ytdl-org/youtube-dl#format-selection)。

## Cookies

某些受支持的视频服务在您登录后能提供更好的体验。例如，如果您使用 Twitch Turbo 或订阅了某位 Twitch 主播，登录后可以避免视频流在广告结束前显示“正在播放广告，请稍后再来”的消息。其他例子还有私有的或已购买的 YouTube 视频，只有登录后才能观看。
您可以在 Home Assistant 配置目录中添加 Netscape 格式的 cookie 文件。每次加载流时都会加载该 cookie 文件：

`config/media_extractor/cookies.txt`

要生成 cookie 文件，您可以使用浏览器扩展（例如 [Get Cookies.txt LOCALLY](https://chromewebstore.google.com/detail/get-cookiestxt-locally/cclelndahbckbenkjhflpdbgdldlbecc)）。如果您想手动创建一个，请遵循此规范：[https://curl.se/rfc/cookie_spec.html](https://curl.se/rfc/cookie_spec.html)。
