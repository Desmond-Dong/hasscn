---
title: Rainforest Eagle
ha_release: 0.97
ha_domain: rainforest_eagle
ha_integration_type: device
ha_category:
  - Meters & monitoring
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@gtdiehl'
  - '@jcalbert'
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
description: 如何在 Home Assistant 中设置 Rainforest Eagle 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Rainforest Eagle

集成来自 Rainforest Automation 的 [Eagle 3](https://www.rainforestautomation.com/rfa-z114-eagle-200-2/)、Eagle-200 和[旧版 Eagle](https://rainforestautomation.com/support/rfa-z109-eagle-support/) 能量网关的用电量与电价数据。这些设备通过 Zigbee Energy Profile 连接到您的智能电表。因此，它们不会连接到您常规的 Zigbee 网络（您的系统中甚至不需要 Zigbee 网络），但通常需要由您的电力公司进行配置（也就是说，连接到您的电表）。然后，您将 Eagle 连接到家庭网络，即可通过设备的本地 API 获取用电量数据。只有当电表提供电价信息时才会包含价格数据。如果您在应用程序中选择了电价方案，则价格数据将不可用。

由于 Eagle 3 运行与 Eagle 200 相同的 API，Home Assistant 会将您的 Eagle 3 设置为“Eagle 200”。

## 配置

要将 Rainforest Eagle device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rainforest_eagle)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=rainforest_eagle) 按钮。

- 搜索 **Rainforest Eagle** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 电表连接

对于 Eagle-200 和 Eagle 3 网关，**电表连接**（Meter connectivity）二进制传感器会报告网关是否已连接到其电表。其状态为**已连接**（Connected）或**已断开**（Disconnected）。如果 Home Assistant 无法从网关获取数据，该传感器将变为**不可用**（Unavailable）。

要查看连接变化，请前往**设置** > **设备与服务**，选择 **Rainforest Eagle**，并打开您网关的设备页面。**活动**面板会显示电表连接传感器的变化。功率和电量读数显示在**历史记录**中，因为数值传感器的变化不会显示在**活动**中。

该集成每 30 秒检查一次电表连接。在两次检查之间发生的断开并重新连接可能不会被检测到。旧版 Eagle-100 网关不提供此传感器。
