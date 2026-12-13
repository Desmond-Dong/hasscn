---
title: Mythic Beasts DNS
ha_release: 0.85
ha_domain: mythicbeastsdns
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Routers & network
ha_iot_class: Cloud Push
ha_quality_scale: legacy
description: 保持您的 Mythic Beasts DNS 更新 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

通过 **Mythic Beasts DNS** 集成，您可以自动更新您在 [Mythic Beasts](https://www.mythic-beasts.com/) 上的动态 DNS 记录。

## 配置

要在您的安装中使用该 集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。

```yaml
# Example configuration.yaml entry
mythicbeastsdns:
  host: YOUR_HOST
  domain: YOUR_DOMAIN
  password: YOUR_API_KEY
```

```yaml
host:
    description: 您想要设为动态的第一部分，即子域名。
    required: true
    type: string
  domain:
    description: 您的域名，例如 `example.com`。
    required: true
    type: string
  password:
    description: 您域名的密码。您可以在域名页面上点击“DNS API”来设置。
    required: true
    type: string
```
