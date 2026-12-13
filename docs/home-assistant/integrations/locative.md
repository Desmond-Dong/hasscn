---
title: Locative
ha_release: 0.86
ha_domain: locative
ha_category:
  - Phones & companion apps
ha_iot_class: Local Push
ha_config_flow: true
ha_platforms:
  - device_tracker
description: 关于如何在 Home Assistant 中使用 Locative 追踪设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Locative

此集成允许您使用 [Locative](https://www.locative.app/) 检测是否在场。Locative 是一款适用于 [iOS](https://apps.apple.com/app/id725198453) 的开源应用，允许用户在进入或离开地理围栏（geofence）时发送 `GET` 或 `POST` 请求。可以将其与 Home Assistant 配置，以更新您的位置。

在您的智能手机上安装：

- [iOS](https://apps.apple.com/app/id725198453)

要配置 Locative，您必须通过配置屏幕中的集成面板进行设置。您必须设置该应用，使其向您的 Home Assistant 实例发送 POST 请求，目标为设置过程中该集成提供的 webhook URL。当您进入或离开地理围栏时，Locative 会向该 URL 发送相应的请求，从而更新 Home Assistant。您无法在 Locative 中指定设备名称。相反，您需要在 `dev-state` 菜单中查找 Locative 在首次 `GET` 时创建的新设备。如果您曾经或正在同时使用 Owntracks，则需要将 Owntracks 设置中使用的设备名称更新为 Locative 生成的名称。

<p class='img'>
  <img src='/home-assistant/images/screenshots/locative.png'/>
</p>

当您进入地理围栏时，您在 Home Assistant 中的位置名称将被设置为该地理围栏在 Locative 中的名称。当您离开地理围栏时，您在 Home Assistant 中的位置名称将被设置为“not home”。
