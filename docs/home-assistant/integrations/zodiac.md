---
title: Zodiac
ha_release: 0.116
ha_domain: zodiac
ha_category:
  - Calculate a value
ha_iot_class: calculated
ha_config_flow: true
ha_codeowners:
  - '@JulienTant'
ha_platforms:
  - sensor
description: 在 Home Assistant 中设置 zodiac 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Zodiac

**Zodiac** 集成 集成用于跟踪当前的星座。

## 配置

要将 Zodiac integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zodiac)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=zodiac) 按钮。

- 搜索 **Zodiac** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

该集成提供一个传感器，将返回以下状态之一：
`aries`、`taurus`、`gemini`、`cancer`、`leo`、`virgo`、`libra`、`scorpio`、`sagittarius`、`capricorn`、`aquarius`、`pisces`。

该传感器还公开以下属性：

- `element`：`fire`、`air`、`earth`、`water`
- `modality`：`cardinal`、`fixed`、`mutable`
