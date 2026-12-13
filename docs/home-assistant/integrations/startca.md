---
title: Start.ca
ha_release: 0.64
ha_domain: startca
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Monitoring
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 关于如何在 Home Assistant 中集成 Start.ca 数据使用情况的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

将您的 [Start.ca](https://www.start.ca/) 账户信息集成到 Home Assistant 中。

## 设置

您可以从以下地址获取 API 密钥：[Start.ca Usage API](https://portal.start.ca/account/usage/api)

## 配置

要在您的安装中使用 Start.ca 集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: startca
    api_key: API_KEY
    total_bandwidth: 400
    monitored_variables:
      - usage
      - usage_gb
      - limit
      - used_download
      - used_upload
      - used_total
      - grace_download
      - grace_upload
      - grace_total
      - total_download
      - total_upload
      - used_remaining
```

```yaml
api_key:
  description: 用于访问该服务的 Start.ca API 密钥。
  required: true
  type: string
total_bandwidth:
  description: 您的数据流量上限（以 GB 为单位）。对于无上限的套餐，请设置为 `0`。
  required: true
  type: string
monitored_conditions:
  description: 要在前端显示的条件。
  required: true
  type: list
  keys:
    usage:
      description: 数据使用量（百分比）。无限流量套餐不支持此传感器。
    usage_gb:
      description: 数据使用量（以 GB 为单位）。
    limit:
      description: 每月数据流量上限（以 GB 为单位）。无限流量套餐不支持此传感器。
    used_download:
      description: 宽限期外下载所使用的数据量（以 GB 为单位）。
    used_upload:
      description: 宽限期外上传所使用的数据量（以 GB 为单位）。
    used_total:
      description: 宽限期外使用的总数据量（下载与上传之和）（以 GB 为单位）。
    grace_download:
      description: 宽限期内下载所使用的数据量（以 GB 为单位）。
    grace_upload:
      description: 宽限期内上传所使用的数据量（以 GB 为单位）。
    grace_total:
      description: 无限流量期间使用的总数据量（下载与上传之和）（以 GB 为单位）。
    total_download:
      description: 总下载数据量（宽限期 + 已使用）（以 GB 为单位）。
    total_upload:
      description: 总上传数据量（宽限期 + 已使用）（以 GB 为单位）。
    used_remaining:
      description: 根据已使用量和提供的总带宽计算出的剩余带宽（以 GB 为单位）。无限流量套餐不支持此传感器。
```
