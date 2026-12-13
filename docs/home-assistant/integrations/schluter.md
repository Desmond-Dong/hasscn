---
title: Schluter
ha_release: 0.108
ha_domain: schluter
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Thermostats & heating
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@prairieapps'
ha_platforms:
  - climate
description: 将您的 Schluter DITRA-HEAT-E-WiFi 温控器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Schluter** 集成 允许您将 [Schluter-DITRA-HEAT-E-WiFi](https://www.schluter.com/schluter-us/en_US/ditra-heat-wifi) 电地暖温控器集成到 Home Assistant 中。

:::important
此集成仅连接到 `ditra-heat-e-wifi.schluter.com` 上的 Schluter 服务，该服务用于北美账户。注册到其他区域 Schluter 服务（例如欧洲使用的服务）的温控器无法与此集成配合使用。
:::

:::important
您需要创建一个 Schluter DITRA-HEAT 账户，并将您的温控器注册到该账户。这可以通过温控器的触摸屏完成，之后会向您发送一封电子邮件以确认您的账户。
:::

## 配置

使用此模块需要您的 Schluter 登录信息（电子邮件和密码）。

要进行设置，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
schluter:
  username: YOUR_SCHLUTER_EMAIL
  password: YOUR_SCHLUTER_PASSWORD
```

```yaml
username:
  description: 用于访问您的 Schluter 账户的电子邮件。
  required: true
  type: string
password:
  description: 用于访问您的 Schluter 账户的密码。
  required: true
  type: string
```

Home Assistant 启动后，您将可以访问注册到您账户的所有温控器。

### 支持的功能

目前，此集成支持以下功能：

- 获取当前温度和目标温度
- 设置目标温度

通过 Home Assistant 调节温度时，温控器将进入“永久模式”，这意味着温控器内编程的时间表将被忽略。您可以按温控器上的“Return to Schedule”（返回时间表）按钮恢复到时间表模式。
