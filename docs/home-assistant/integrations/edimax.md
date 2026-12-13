---
title: Edimax
ha_release: pre 0.7
ha_domain: edimax
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Plugs & switches
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - switch
description: 将 Edimax 开关集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

这个 **Edimax** 集成 允许您控制 [Edimax](https://www.edimax.com/edimax/merchandise/merchandise_list/data/edimax/global/home_automation_smart_plug/) 开关的状态。

要在您的安装中使用 Edimax 开关，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
switch:
  - platform: edimax
    host: 192.168.1.32
```

```yaml
host:
  description: "您的 Edimax 开关的 IP 地址，例如：`192.168.1.32`。"
  required: true
  type: string
username:
  description: 您的 Edimax 开关的用户名。
  required: false
  default: admin
  type: string
password:
  description: 您的 Edimax 开关的密码。
  required: false
  default: 1234
  type: string
name:
  description: 显示此开关时使用的名称。
  required: false
  default: Edimax Smart Plug
  type: string
```
