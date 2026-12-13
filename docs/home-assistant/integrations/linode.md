---
title: Linode
ha_release: 0.57
ha_domain: linode
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Cloud & developer tools
ha_iot_class: Cloud Polling
ha_quality_scale: legacy
ha_platforms:
  - binary_sensor
  - switch
description: 在 Home Assistant 中设置 Linode 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Linode** 集成 集成允许您从 Home Assistant 访问您的 [Linode](https://linode.com) 系统的信息。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [开关](#switch)

## 设置

从您的 Linode 账户获取 oAuth2 访问令牌（Access Token）。

- <https://cloud.linode.com>
- 登录
- 选择 API Tokens
- 创建个人访问令牌（Personal Access Token），
- 分配范围（请选择所需的最小访问权限。）

## 配置

要将 Linode 集成到 Home Assistant，请在您的 `configuration.yaml` 文件中添加以下部分。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
linode:
  access_token: YOUR_ACCESS_TOKEN
```

```yaml
access_token:
    description: Linode 访问令牌。
    required: true
    type: string
```

## 二进制传感器

`linode` 二进制传感器平台允许您监控您的 Linode 节点。

在您的 `configuration.yaml` 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: linode
    nodes:
      - 'myvpsname'
```

```yaml
nodes:
  description:  您想要控制的 VPS 列表。
  required: true
  type: string
```

## 开关

`linode` 开关平台允许您开启和关闭您的 Linode 节点。

在您的 `configuration.yaml` 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
switch:
  - platform: linode
    nodes:
      - 'myvpsname'
```

```yaml
nodes:
    description:  您想要控制的 VPS 列表。
    required: true
    type: string
```
