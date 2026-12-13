---
title: ClickSend SMS
ha_release: 0.48
ha_domain: clicksend
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Email, SMS & calls
ha_iot_class: Cloud Push
ha_quality_scale: legacy
ha_platforms:
  - notify
description: 将 ClickSend 通知添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**ClickSend SMS** 集成 集成使用 [ClickSend](https://clicksend.com) 从 Home Assistant 发送通知。

## 前提条件

前往您的 [ClickSend Dashboard](https://dashboard.clicksend.com) 页面并创建新项目。创建项目后，您现在应该能够获取您的 `username` 和 `api_key`。

## 配置

要将 ClickSend 添加到您的安装中，请在您的 Home Assistant `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
notify:
  - platform: clicksend
    name: ClickSend
    username: CLICKSEND_USERNAME
    api_key: CLICKSEND_API_KEY
    recipient: PHONE_NO

# Multiple recipients
notify:
  - platform: clicksend
    name: ClickSend
    username: CLICKSEND_USERNAME
    api_key: CLICKSEND_API_KEY
    recipient: [PHONE_NO1, PHONE_NO2]
```

```yaml
name:
  description: "设置可选参数 name 可以创建多个通知器。默认值为 `ClickSend`。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: false
  type: string
username:
  description: 您的 Clicksend 用户名。
  required: true
  type: string
api_key:
  description: 您的 Clicksend API 密钥。
  required: true
  type: string
recipient:
  description: "一个或多个电话号码。这是您想要发送 SMS 通知消息的目标号码，例如 `09171234567` 或 `[09171234567, 09177654321]`。"
  required: true
  type: [string, list]
sender:
  description: "用于 SMS 消息的 ClickSend 发送者 ID（Sender ID），例如在您的 ClickSend 账户中配置的已批准的 Alpha 标签或电话号码。发送者 ID 的可用性和要求因国家/地区而异。如果您的账户需要已批准的发送者 ID，请配置此选项而不是使用默认值。"
  required: false
  type: string
  default: "`hass`"
```

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。
