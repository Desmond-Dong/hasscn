---
title: Ombi
ha_release: 0.100
ha_domain: ombi
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - TV & streaming
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@larssont'
ha_platforms:
  - sensor
description: 在 Home Assistant 中设置 Ombi 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Ombi** 集成 会监控来自您的 [Ombi](https://ombi.io) 实例的数据。

## 设置

此 集成 需要使用用户 `password` 或 `api_key` 对您的 Ombi 实例进行身份验证。

要找到您的 `api_key`，请打开 Ombi 网页界面。导航到 **Settings**，然后进入 **Ombi**，您应该就能看到您的 `api_key`。

如果您想使用 `password` 身份验证，只需使用您平时登录 Ombi 所用的相同 `password` 即可。或者，您也可以在 Ombi 中创建一个专用于 Home Assistant 的单独本地账户。为此，请打开 Ombi 网页界面，导航到 **User Management**，然后点击 **Add User To Ombi**。输入您想要的用户详细信息，并在配置此集成时使用相同的详细信息。

## 配置

如果要启用此 集成，请将以下几行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
ombi:
  host: OMBI_HOST
  username: OMBI_USERNAME
  password: OMBI_PASSWORD
```

```yaml
host:
  description: Ombi 所运行的主机名或 IP 地址。
  required: true
  type: string
username:
  description: 您的 Ombi 用户名。
  required: true
  type: string
password:
  description: 您的 Ombi 密码。[`password`](#password) 和 [`api_key`](#api_key) 不能同时指定。
  required: exclusive
  type: string
api_key:
  description: 您的 Ombi API 密钥。[`password`](#password) 和 [`api_key`](#api_key) 不能同时指定。
  required: exclusive
  type: string
port:
  description: Ombi 所运行的端口。
  required: false
  default: 5000
  type: integer
urlbase:
  description: 您的 Ombi 实例的基础 URL 路径。
  required: false
  type: string
ssl:
  description: 连接到 Ombi 时是否使用 SSL。
  required: false
  default: false
  type: boolean
```

## 配置完整示例

```yaml
# Example configuration.yaml entry
ombi:
  host: OMBI_HOST
  username: OMBI_USERNAME
  api_key: OMBI_API_KEY
  port: OMBI_PORT
  urlbase: ombi/
  ssl: true
```

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
