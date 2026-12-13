---
title: Flock
ha_release: 0.71
ha_domain: flock
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Chat apps
ha_iot_class: Cloud Push
ha_quality_scale: legacy
ha_platforms:
  - notify
description: 有关如何将 Flock 通知添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Flock** 集成 集成使用 [Flock.com](https://flock.com) 从 Home Assistant 发送通知。

## 设置

前往 [Flock.com 管理网站](https://admin.flock.com/#!/webhooks) 并创建一个新的"Incoming Webhooks"。选择一个用于接收来自 Home Assistant 通知的频道，指定一个名称，然后按 *Save and Generate URL*。

<p class='img'>
  <img src='/home-assistant/images/integrations/flock/flock-webhook.png' />
</p>

您将需要 URL 的最后一部分，即您房间的 `access_token`。

<p class='img'>
  <img src='/home-assistant/images/integrations/flock/new-webhook.png' />
</p>

## 配置

要将 Flock 通知添加到您的安装中，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: flock
    access_token: YOUR_ROOM_TOKEN
```

```yaml
name:
  description: "可选参数 `name` 允许创建多个通知器（notifier）。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: false
  type: string
  default: notify
access_token:
  description: Webhook URL 的最后一部分。
  required: true
  type: string
```

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。
