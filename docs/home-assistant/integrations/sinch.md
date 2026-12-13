---
title: Sinch SMS
ha_release: 0.101
ha_domain: sinch
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Email, SMS & calls
ha_iot_class: Cloud Push
ha_quality_scale: legacy
ha_codeowners:
  - '@bendikrb'
ha_platforms:
  - notify
description: 将 Sinch 通知添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Sinch SMS** 集成 使用 [Sinch](https://www.sinch.com/products/apis/messaging/sms/) 来发送来自 Home Assistant 的通知。

## 前提条件

前往你的 [Sinch Dashboard](https://dashboard.sinch.com/sms/api/rest) 并点击“Add new REST API”。此时你应该可以获取你的 `service_plan_id` 和 `api_key`。

## 配置

要将 Sinch 添加到你的安装中，请在你的 Home Assistant `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
notify:
  - platform: sinch
    service_plan_id: SINCH_SERVICE_PLAN_ID
    api_key: SINCH_API_KEY
```

```yaml
name:
  description: "设置可选参数 name 可以创建多个通知器。默认值为 `Sinch`。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: false
  type: string
service_plan_id:
  description: 你的 Sinch Service Plan ID。
  required: true
  type: string
api_key:
  description: 你的 API Token。
  required: true
  type: string
default_recipient:
  description: "一个或多个电话号码。这是你默认（在动作中未指定 `target` 时）想要发送 SMS 通知消息的目标，例如 `09171234567` 或 `[09171234567, 09177654321]`。"
  required: false
  type: [string, list]
sender:
  description: 发送者的名称或号码。
  required: false
  type: string
  default: 'Home Assistant'
```

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

### 完整配置示例

```yaml
# Example configuration.yaml entry
notify:
  - platform: sinch
    name: Sinch
    service_plan_id: SINCH_SERVICE_PLAN_ID
    api_key: SINCH_API_KEY
    default_recipient: [PHONE_NO1, PHONE_NO2]
    sender: Home Assistant
```
