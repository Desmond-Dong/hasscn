---
title: LIFX Cloud
ha_release: 0.43
ha_domain: lifx_cloud
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Bulbs & lamps
ha_iot_class: Cloud Push
ha_quality_scale: legacy
ha_platforms:
  - scene
description: 在 Home Assistant 中使用 LIFX 原生场景的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**LIFX Cloud** 集成 允许您激活 LIFX 手机应用存储在 LIFX 云端的场景。

要启用 LIFX Cloud 集成，请将其添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
scene:
  - platform: lifx_cloud
    token: YOUR_LIFX_TOKEN
```

然后您可以通过手机应用中的名称来激活每个场景：

```yaml
  - action: scene.turn_on
    target:
      entity_id: scene.goodnight
```

```yaml
token:
  description: 您的 LIFX Cloud 账户的 API 令牌。
  required: true
  type: string
timeout:
  description: 网络超时时间（秒）。
  required: false
  default: 10
  type: integer
```

### 获取 API 令牌

您可以在 LIFX 网站上创建 API 令牌：
1. 登录 [LIFX Cloud](https://cloud.lifx.com/)
2. 点击您的电子邮箱地址，选择 _Personal Access Tokens_
3. 现在点击 _Generate New Token_
4. 输入一个有意义的标签，例如 'Home Assistant'
5. 点击 _Generate_
6. 复制此时显示的令牌
7. 将令牌粘贴到 Home Assistant 配置文件中
