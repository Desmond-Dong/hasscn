---
title: PoolSense
ha_release: 0.113
ha_domain: poolsense
ha_integration_type: device
ha_category:
  - Pools & spas
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@haemishkyd'
ha_platforms:
  - binary_sensor
  - sensor
description: 如何将您的 PoolSense 设备集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# PoolSense

[PoolSense](https://www.proautomation.co/) 是一款智能泳池监测器，通过 SigFox 将数据发布到云端。PoolSense 免去了您修复泳池水质问题所花费的时间和精力。PoolSense 智能泳池监测器中的精准传感器会按固定时间间隔将数据发送到云服务器。

Home Assistant 目前支持以下信息：

- 氯含量
- pH 值
- 水温
- 电池
- pH 状态指示器
- 氯状态指示器

## 前提条件

您需要使用该设备配套的独立应用程序注册用户名和密码。

- [Google](https://play.google.com/store/apps/details?id=co.proautomation.app.poolSense)
- [Apple](https://apps.apple.com/app/id1288535609)

## 配置

要将 PoolSense device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=poolsense)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=poolsense) 按钮。

- 搜索 **PoolSense** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 提示

建议您使用以下传感器创建自己的卡片：

- `sensor.poolsense_chlorine`
- `sensor.poolsense_ph`
- `sensor.poolsense_battery`
- `sensor.poolsense_temperature`
- `sensor.poolsense_last_seen`

将 `sensor.poolsense_ph_status` 和 `sensor.poolsense_chlorine_status` 保留为徽章（badge）。
