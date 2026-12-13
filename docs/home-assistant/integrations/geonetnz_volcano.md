---
title: GeoNet NZ Volcano
ha_release: 0.103
ha_domain: geonetnz_volcano
ha_integration_type: service
ha_category:
  - Public warnings
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@exxamalte'
ha_platforms:
  - sensor
description: 如何将 GeoNet 新西兰火山警报级别信息源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# GeoNet NZ Volcano

**GeoNet NZ Volcano** 集成允许您使用新西兰 [GeoNet](https://www.geonet.org.nz/) 提供的 GeoJSON 信息源，其中包含新西兰地区火山的相关信息。
它会根据与 Home Assistant 位置的距离进行筛选，显示这些火山的信息。

实体（entity）会在每次从信息源更新时自动生成并更新。每个实体将[火山警报级别](https://www.geonet.org.nz/about/volcano/val)定义为其状态。火山的纬度和经度作为属性（attribute）包含在内，以便自动显示在默认地图上。

数据每 5 分钟更新一次。

<p class='img'>
  <img src='/home-assistant/images/integrations/geonetnz_volcano/map.png' />
</p>

<p class='img'>
  <img src='/home-assistant/images/integrations/geonetnz_volcano/sensor.png' />
</p>

:::note
本集成所使用的素材根据[知识共享署名 3.0 新西兰许可协议（Creative Commons Attribution 3.0 New Zealand, CC BY 3.0 NZ）](http://creativecommons.org/licenses/by/3.0/nz/)提供。
对其进行修改仅出于在 Home Assistant 中展示该素材的目的。
更多信息请参阅[创作者的免责声明](https://www.geonet.org.nz/disclaimer)和[数据政策](https://www.geonet.org.nz/policy)。

我们感谢新西兰 GeoNet 项目及其赞助方 EQC、GNS Science 和 LINZ 为本集成提供的数据/图像。
:::

## 配置

要将 GeoNet NZ Volcano service 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=geonetnz_volcano)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=geonetnz_volcano) 按钮。

- 搜索 **GeoNet NZ Volcano** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 状态属性

除了标准属性之外，每个实体还可以使用以下状态属性：

| 属性              | 描述 |
|------------------------|-------------|
| latitude               | 火山的纬度。  |
| longitude              | 火山的经度。 |
| external_id            | 信息源中用于标识火山的外部 ID。 |
| activity               | 火山活动。 |
| hazards                | 最可能发生的灾害。 |
| distance               | 到 Home Assistant 位置的距离（单位为公里或英里）。 |
| last update            | 上次从信息源更新的时间戳。  |
| last update successful | 上次从信息源成功更新的时间戳。  |
