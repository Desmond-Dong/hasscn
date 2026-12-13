---
title: Sesame Smart Lock
ha_release: 0.47
ha_domain: sesame
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Locks & access
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - lock
description: 将 CANDY HOUSE 的 Sesame 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Sesame 智能门锁**集成允许您控制由 CANDY HOUSE, Inc. 制造的 [Sesame](https://candyhouse.co/) 智能门锁。

## Sesame 智能门锁版本

本文档介绍的集成仅适用于原始版 Sesame 门锁。

Sesame 智能门锁第 5 版和 Hub 第 3 版于 2025 年发布，可以通过 Matter 集成与 Home Assistant 集成。

## 配置

您的 Sesame 需要与单独购买的独立 [Wi-Fi Access Point](https://candyhouse.co/collections/frontpage/products/wi-fi-access-point) 配对。

您还需要在 [my.candyhouse.co](https://my.candyhouse.co/#/credentials) 上生成一个 API 密钥。

一旦您使用上述任一方式启用了远程访问，并且在 Sesame 应用中为该门锁的设置启用了 Integration - cloud 选项，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
lock:
  - platform: sesame
    api_key: YOUR_SESAME_API_KEY
```

```yaml
api_key:
  description: 您的 Sesame 账户的 API 密钥。
  required: true
  type: string
```
