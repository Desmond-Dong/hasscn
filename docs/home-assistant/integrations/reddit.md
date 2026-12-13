---
title: Reddit
ha_release: 0.89
ha_domain: reddit
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - News & social media
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - sensor
description: 如何将 Reddit 传感器集成到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Reddit** 集成 集成来自 [Reddit](https://reddit.com/) 的数据，用于监控您喜爱的 subreddit。

## 设置

要设置此传感器，您需要为您将用于连接的用户账户生成 `client_id` 和 `client_secret`。请按照[此 Wiki 页面](https://github.com/reddit-archive/reddit/wiki/OAuth2-Quick-Start-Example)中的第一步操作。

:::important
此集成不支持 Reddit 的双因素认证。如果您为 Reddit 账户启用了双因素认证，请创建一个不带双因素认证的单独 Reddit 账户，以供 Home Assistant 使用。
:::

## 配置

要启用此 集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: reddit
    username: !secret reddit_username
    password: !secret reddit_password
    client_id: !secret reddit_client_id
    client_secret: !secret reddit_client_secret
    subreddits:
      - news
      - worldnews
```

```yaml
username:
  description: 您的 Reddit 账户用户名。
  required: true
  type: string
password:
  description: 您的 Reddit 账户密码。
  required: true
  type: string
client_id:
  description: 您的 Reddit 账户客户端 ID。
  required: true
  type: string
client_secret:
  description: 您的 Reddit 账户客户端密钥
  required: true
  type: string
subreddits:
  description: 您想要获取数据的 subreddit 列表。
  required: true
  type: list
sort_by:
  description: "按 `new`、`top`、`controversial` 和 `hot` 对 Reddit 帖子进行排序。"
  required: false
  type: string
  default: hot
```
