---
title: Telldus Live
ha_release: 0.11
ha_domain: tellduslive
ha_integration_type: hub
ha_category:
  - Smart home hubs
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@fredrike'
ha_platforms:
  - binary_sensor
  - cover
  - light
  - sensor
  - switch
description: 将 Telldus Live 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Telldus Live

**Telldus Live** 集成 集成（integration）可让你连接到 [Telldus Live](https://live.telldus.com) API。它是一个云平台，用于连接你家中与 Tellstick Net 或 Tellstick ZNet 相连的设备。

:::important
你需要订阅 [Telldus Premium](https://telldus.com/en/telldus-premium/) 才能访问云 API（https://telldus.com/en/important-announcement-english/）。
:::

本地 API 目前仅支持一台设备。本地 API 仅在 Znet Lite 产品上受支持，较旧的硬件（例如 Tellstick Net）不支持本地 API。

## 配置

要将 Telldus Live hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tellduslive)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=tellduslive) 按钮。

- 搜索 **Telldus Live** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

该集成将通过 Home Assistant 用户界面提供配置，让你将其与你的 Telldus Live 账户关联。

:::note
如果你收到错误消息："The path '/tellduslive/authorize' was not found"，你必须切换到允许 HTTP 连接的网页浏览器。已知 Firefox 可以正常工作，而 Chrome 已知会导致问题。
:::
