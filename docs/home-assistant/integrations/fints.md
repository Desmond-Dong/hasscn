---
title: FinTS
ha_release: 0.70
ha_domain: fints
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_integration_type: service
ha_category:
  - Finance
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 关于如何使用 FinTS 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

通过 **FinTS** 集成，您可以从银行获取账户信息。这只适用于支持 FinTS（又称 HBCI）标准的银行。FinTS 标准被许多德国银行使用。因此，如果您没有德国银行账户，这很可能对您不起作用。要了解您的银行是否支持 FinTS，请查看银行网站或致电其热线。

## 配置

要了解您的银行的配置信息，请查看其网站或致电其热线。不要使用您在互联网上找到的随机信息！由于您将银行账户信息存储在 Home Assistant 配置中：请确保此配置不被任何人访问。

对于您在该银行拥有的每个账户，都会创建一个单独的传感器。如果您在同一家银行有多个账户，您可以选择想要哪些账户，还可以为账户命名。

要启用 FinTS，请将以下行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: fints
    bank_identification_number: ID_FOR_YOUR_BANK
    username: YOUR_FINTS_USERNAME
    pin: YOUR_PIN
    url: URL_FOR_YOUR_BANK
```

```yaml
name:
  description: 银行的名称。
  required: false
  type: string
bank_identification_number:
  description: 银行识别码，在大多数情况下是"Bankleitzahl"。
  required: true
  type: string
username:
  description: 您的 FinTS 用户名。
  required: true
  type: string
pin:
  description: 您的 FinTS PIN 码或密码。
  required: true
  type: string
url:
  description: 您银行的 FinTS 服务器的 URL。
  required: true
  type: string
accounts:
  description: 要显示的余额账户。如果未设置，则显示所有账户。
  required: false
  type: list
  keys:
    account:
      description: 余额账户的 IBAN。
      required: true
      type: string
    name:
      description: 使用此字段为账户起一个有意义的名称。
      required: false
      type: string
holdings:
  description: 您银行的持仓账户。如果未设置，则显示所有账户。
  required: false
  type: list
  keys:
    account:
      description: 经典账号。
      required: true
      type: string
    name:
      description: 使用此字段为账户起一个有意义的名称。
      required: false
      type: string
```
