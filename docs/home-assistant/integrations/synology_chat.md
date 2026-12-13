---
title: Synology Chat
ha_release: 0.65
ha_domain: synology_chat
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Chat apps
ha_iot_class: Cloud Push
ha_quality_scale: legacy
ha_platforms:
  - notify
description: 有关如何将 Synology Chat 机器人通知添加到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Synology Chat** 集成 允许您以 Synology Chat 机器人的身份向您的 [Synology Chat](https://www.synology.com/en-us/dsm/feature/chat) 安装发送通知。

要配置 Synology Chat 机器人，首先必须创建一个 [Synology Chat 集成传入 Webhook](https://www.synology.com/en-us/knowledgebase/DSM/tutorial/Collaboration/How_to_configure_webhooks_and_slash_commands_in_Chat_Integration#t2.1)。完成后，您将获得一个 Webhook URL。这是 Home Assistant 配置中所需要的。

要在您的安装中启用 Synology Chat 通知，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
notify:
  - platform: synology_chat
    name: hass_synchat
    resource: https://example.your.synology.com/webapi/entry.cgi?api=SYNO.Chat.External&method=incoming&version=1&token=ABCDEFG
```

```yaml
name:
  description: "设置参数 `name` 可以创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: true
  type: string
verify_ssl:
  description: 如果需要关闭 HTTPS 资源的 SSL/TLS 验证（用于自签名证书）。
  required: false
  type: boolean
  default: true
resource:
  description: 传入 Webhook 的 URL。
  required: true
  type: string
```

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

一个完整的动作示例：

```json
{"message": "This is a test message",
 "data":{
     "file_url":"https://example.com/wp-content/uploads/sites/14/2011/01/cat.jpg"
     }
 }
```
