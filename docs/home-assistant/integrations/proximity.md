---
title: Proximity
ha_release: 0.13
ha_domain: proximity
ha_category:
  - Presence & location
  - Calculate a value
ha_iot_class: calculated
ha_quality_scale: internal
ha_config_flow: true
ha_codeowners:
  - '@mib1185'
ha_platforms:
  - diagnostics
  - sensor
description: 在 Home Assistant 中设置距离（Proximity）监测的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Proximity

**距离（Proximity）**集成允许您监测设备或人员与特定[地理位置区域](/home-assistant/integrations/zone/)的距离以及行进方向。

当您希望基于特定区域以外的位置执行自动化时，此集成有助于减少所需的自动化规则数量。基于[地理位置区域](/home-assistant/docs/automation/trigger#zone-trigger)和[状态](/home-assistant/docs/automation/trigger#state-trigger)的触发器可以实现类似的控制，但当需要考虑行进方向等因素时，规则数量会呈指数级增长。

一些使用示例包括：

- 当您接近家时调高恒温器温度
- 当您离家越远时调低温度

## 配置

要将 Proximity integration 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=proximity)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=proximity) 按钮。

- 搜索 **Proximity** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

:::note
添加**距离（Proximity）**集成时，系统会提示您定义**容差距离**。容差距离必须以米（m）为单位提供，用于过滤掉微小的 GPS 坐标变化（_由于 GPS 的不精确性_），以计算行进方向。
:::

## 传感器

将创建以下传感器实体。

### 距离

对于每个被追踪的[设备](/home-assistant/integrations/device_tracker/)或[人员](/home-assistant/integrations/person/)，都会创建一个传感器，显示其与被监测区域边缘的距离，单位取决于您在 [Home Assistant 单位系统](/home-assistant/docs/configuration/basic)中的选择。当被追踪的人员或设备进入被监测区域时，距离将设置为 0。

### 行进方向

对于每个被追踪的设备或人员，都会创建一个传感器，显示其前往或离开被监测区域的行进方向。可能的状态为：

- `arrived`
- `away_from`
- `stationary`
- `towards`
- `unknown`

:::important
要计算被追踪设备或人员的距离和行进方向，他们必须提供地理位置信息。
:::

### 最近的设备

会创建一个传感器，显示距离被监测区域最近（_距离最短_）的设备或人员。如果多个设备或人员处于相同的最近距离，此传感器将显示所有这些设备或人员。

### 最近距离

此传感器显示距离被监测区域最近的设备或人员的距离。单位取决于您在 [Home Assistant 单位系统](/home-assistant/docs/configuration/basic)中的设置。当被追踪的人员或设备进入被监测区域时，距离将设置为 0。

### 最近行进方向

此传感器显示距离被监测区域最近的设备或人员的行进方向。可能的状态为：

- `arrived`
- `away_from`
- `stationary`
- `towards`
- `unknown`

### 视频教程

这个全面的视频教程讲解了如何使用距离（Proximity）集成，根据您的存在状态（离开或进入房屋周围的区域）自动调节家中的供暖。

<lite-youtube videoid="0ojMz1s3Y84" videotitle="Mastering Geofencing in Home Assistant with Proximity and Presence Detection: An Ultimate Guide" posterquality="maxresdefault"></lite-youtube>
