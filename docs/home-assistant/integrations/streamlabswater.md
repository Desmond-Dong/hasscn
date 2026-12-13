---
title: StreamLabs
ha_release: 0.95
ha_domain: streamlabswater
ha_integration_type: service
ha_category:
  - Meters & leak detection
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_platforms:
  - binary_sensor
  - sensor
description: 如何将 Streamlabs Water 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# StreamLabs

**StreamLabs** 集成 用于与 [StreamLabs 水监测设备](https://www.streamlabswater.com/)交互，以获取用水信息并管理设备的离家模式（away mode）。[StreamLabs Water API](https://developer.streamlabswater.com) 用于获取每日、每月和每年的用水量以及当前的离家模式。

:::important
StreamLabs Water API 的访问并非免费，您必须拥有支持 API 访问的 StreamPlus™ 订阅级别。更多信息请访问 [https://streamlabswater.com/subscription](https://streamlabswater.com/subscription)。
:::

Home Assistant 目前支持以下设备类型：

- 二进制传感器（binary sensor）
- 传感器（sensor）

在使用此集成之前，您需要按照 [StreamLabs API 入门部分](https://developer.streamlabswater.com/docs/getting-started.html)中的说明申请一个 API 密钥。请务必申请 API 密钥，而不是 OAuth 令牌。

## 配置

要将 StreamLabs service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=streamlabswater)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=streamlabswater) 按钮。

- 搜索 **StreamLabs** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
