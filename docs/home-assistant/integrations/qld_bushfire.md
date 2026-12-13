---
title: Queensland Bushfire Alert
ha_release: 0.95
ha_domain: qld_bushfire
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: service
ha_category:
  - Public warnings
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@exxamalte'
ha_platforms:
  - geo_location
description: 将昆士兰丛林火灾警报（Queensland Bushfire Alert）信息源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Queensland Bushfire Alert** 集成 集成可让您集成包含昆士兰[丛林火灾警报](https://www.qfes.qld.gov.au/Current-Incidents)的 GeoRSS 信息源。它会从该信息源获取警报，并根据与 Home Assistant 位置的距离进行筛选，显示这些警报的信息。

实体（entity）会随着信息源的每次更新自动生成、更新和删除。每个实体都定义了纬度和经度，会自动显示在默认地图上，或通过定义来源 `qld_bushfire` 显示在地图卡片上。以公里为单位的距离可作为每个实体的状态（state）获取。

<p class='img'>
  <img src='/home-assistant/images/screenshots/qld-bushfire-feed-map.png' />
</p>

数据每 5 分钟更新一次。

:::note
此集成使用的素材根据 [Creative Commons Attribution 4.0 许可证](https://creativecommons.org/licenses/by/4.0/legalcode)提供。
仅为在 Home Assistant 中呈现该素材的目的而进行了修改。
更多信息请参阅[创作者的版权声明](https://www.qfes.qld.gov.au/copyright)。
:::

## 配置

要集成昆士兰丛林火灾警报信息源，请将以下几行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
geo_location:
  - platform: qld_bushfire
```

```yaml
categories:
  description: 信息源中找到的类别名称列表。只有信息源中匹配这些类别之一的警报才会被包含。有效类别为 'Emergency Warning'、'Watch and Act'、'Advice'、'Notification' 和 'Information'。
  required: false
  type: list
radius:
  description: 以 Home Assistant 坐标为中心、以公里为单位的距离范围，该范围内的丛林火灾警报会被包含。
  required: false
  type: float
  default: 20.0
latitude:
  description: 作为事件考虑范围中心的坐标的纬度。
  required: false
  type: string
  default: Latitude defined in your configuration
longitude:
  description: 作为事件考虑范围中心的坐标的经度。
  required: false
  type: string
  default: Longitude defined in your configuration
```

## 状态属性

除了标准属性之外，每个实体还可以使用以下状态属性：

| Attribute        | Description                                                                      |
| ---------------- | -------------------------------------------------------------------------------- |
| latitude         | 丛林火灾警报的纬度。                                                  |
| longitude        | 丛林火灾警报的经度。                                                 |
| source           | `qld_bushfire`，可与 `geo_location` 自动化触发器配合使用。 |
| external_id      | 信息源中用于标识该丛林火灾警报的外部 ID。     |
| title            | 来自信息源的原始标题。                                                    |
| publication_date | 此警报首次发布的日期和时间。                               |
| updated_date     | 此警报最后更新的日期和时间。                                  |
| status           | 警报的状态，例如 "Patrolled"、"Going"、"Contained"              |

## 完整配置

```yaml
# Example configuration.yaml entry
geo_location:
  - platform: qld_bushfire
    radius: 30
    categories:
      - 'Emergency Warning'
      - 'Watch and Act'
    latitude: -24.85
    longitude: 152.35
```
