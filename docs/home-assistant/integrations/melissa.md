---
title: Melissa
ha_release: 0.63
ha_domain: melissa
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@kennedyshead'
ha_platforms:
  - climate
description: 将 Melissa Climate 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Melissa** 集成 是连接 [Melissa Climate](https://seemelissa.com/) 空调控制的主要集成。

目前 Home Assistant 支持以下设备类型：

- Climate（空调）

如果配置了 Melissa 集成，climate 平台将自动进行配置。

## 配置

要设置 Melissa 集成，请将以下信息添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
melissa:
  username: YOUR_MELISSA_USERNAME
  password: YOUR_PASSWORD
```

```yaml
username:
    description: 访问您的 Melissa 账户所需的用户名。
    required: true
    type: string
  password:
    description: 访问您的 Melissa 账户所需的密码。
    required: true
    type: string
```
