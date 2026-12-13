---
title: Geofency
ha_release: 0.53
ha_domain: geofency
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Phones & companion apps
ha_iot_class: Cloud Push
ha_config_flow: true
ha_platforms:
  - device_tracker
description: 关于如何在 Home Assistant 中使用 Geofency 追踪设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

此集成用于设置与 [Geofency](https://www.geofency.com/) 的集成。Geofency 是一款付费的 iOS 应用，允许用户配置在进入或离开地理围栏（geofence）或 iBeacon 区域时发送请求。可以将其与 Home Assistant 配置，以更新您的位置。

## 配置

要配置 Geofency，您必须通过配置界面中的集成面板进行设置。然后，您必须配置 iOS 应用（通过 Webhook 功能），向集成在设置过程中提供的 webhook URL 发送 POST 请求到您的 Home Assistant 实例。使用默认的 POST 格式。请确保为移动信标启用“Update Geo-Position”功能。

Geofency 会自动生成用于地理围栏的设备追踪器名称，您可以在第一次请求后在集成部分找到它。对于信标，设备名称将为 `beacon_<name from Geofency>`，例如 `device_tracker.beacon_car`。

使用移动信标（可选）时，仍需要在 `configuration.yaml` 文件中添加条目，因为无法通过集成面板添加。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
mobile_beacons:
  description: 要被视为*移动*的信标名称列表。该名称必须与您在 Geofency 中配置的名称一致。默认情况下，信标将被视为*固定*。
  required: false
  type: list
```

使用移动信标时，`geofency` 集成的配置示例如下所示：

```yaml
# Example configuration.yaml entry
geofency:
  mobile_beacons:
    - car
    - keys
```

### 地理位置区域

当您进入地理围栏或固定信标时，您在 Home Assistant 中的位置名称将被设置为 Geofency 中地理围栏或信标位置的名称。当您离开地理围栏或固定信标时，您在 Home Assistant 中的位置名称将被设置为 `not home`。对于移动信标，只要在[地理位置区域](/home-assistant/integrations/zone/)之外进入或离开信标，位置名称就会是 `not_home`，否则将被设置为该地理位置区域的名称。

为了让 Geofency 与[距离](/home-assistant/integrations/proximity/)集成更好地配合使用，您应该在 Webhook 配置界面中启用“Send Current Location”功能。这可以确保离开事件中包含的是_当前_的 GPS 坐标，而不是所离开地理位置区域（中心）的坐标。
