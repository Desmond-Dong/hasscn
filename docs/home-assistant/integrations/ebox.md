---
title: EBox
ha_release: 0.39
ha_domain: ebox
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Routers & network
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 在 Home Assistant 中集成 EBox 数据使用量的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

将您的 [EBox](https://client.ebox.ca/) 账户信息集成到 Home Assistant 中。

## 配置

要在您的安装中使用 EBox 传感器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: ebox
    username: MYUSERNAME
    password: MYPASSWORD
    monitored_variables:
     - before_offpeak_download
     - before_offpeak_upload
     - before_offpeak_total
```

```yaml
username:
  description: 您的 EBox 用户名。
  required: true
  type: string
password:
  description: 您的 EBox 密码。
  required: true
  type: string
name:
  description: 传感器的名称。
  required: false
  default: EBox
  type: string
monitored_variables:
  description: 要监控的变量。
  required: true
  type: list
  keys:
    before_offpeak_download:
      description: 非高峰时段前的下载量
    before_offpeak_upload:
      description: 非高峰时段前的上传量
    before_offpeak_total:
      description: 非高峰时段前的总用量
    offpeak_download:
      description: 非高峰时段下载量
    offpeak_upload:
      description: 非高峰时段上传量
    offpeak_total:
      description: 非高峰时段总用量
    download:
      description: 下载量
    upload:
      description: 上传量
    total:
      description: 总用量
    balance:
      description: 账户余额
    limit:
      description: 用量限制
    usage:
      description: 用量百分比
```
