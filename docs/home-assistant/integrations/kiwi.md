---
title: KIWI
ha_release: 0.72
ha_domain: kiwi
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Locks & access
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - lock
description: 关于如何集成 KIWI 智能门锁和智能门禁的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**KIWI** 集成 允许您打开 KIWI 智能门锁和智能门禁设备。
开始使用只需要一个 KIWI 账户。请在 [KIWI 网站](https://kiwi.ki/login/) 注册。

## 配置

要启用 KIWI 集成，请将其添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
lock:
  - platform: kiwi
    username: mail@example.com
    password: mySecretPassword
```

```yaml
username:
  required: true
  description: 您的 KIWI 账户的用户名。
  type: string
password:
  required: true
  description: 您的 KIWI 账户的密码。
  type: string
```
