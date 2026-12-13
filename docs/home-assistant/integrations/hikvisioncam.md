---
title: Hikvision
ha_release: pre 0.7
ha_domain: hikvisioncam
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Cameras
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@fbradyirl'
ha_platforms:
  - switch
description: 将 Hikvision 摄像头开关集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

此 **Hikvision** 集成 允许您控制 [Hikvision](https://www.hikvision.com/) 摄像头上的移动侦测设置。

:::important
目前仅支持使用默认的 HTTPS 端口。
:::

要在您的安装中使用 Hikvision 摄像头，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
switch:
  - platform: hikvisioncam
    host: 192.168.1.32
```

在 Hikvision 摄像头设置中，您还需要进行一些更改：
- 在摄像头菜单中，导航到 Network >> Advanced Settings >> Integration Protocol。勾选 'Enable Hikvision-CGI' 复选框，并将 'Hikvision-CGI Authentication' 设置为 'digest/basic'。
- 确保摄像头用户拥有更改参数设置的权限。在菜单中导航到 System Settings >> User Management >> User Management。选择正确的用户，点击 'Modify' 并勾选 'Remote: Parameters Settings' 复选框。

```yaml
host:
  description: 您的 Hikvision 摄像头的 IP 地址，例如 `192.168.1.32`。
  required: true
  type: string
port:
  description: 连接到您的 Hikvision 摄像头的端口。
  required: false
  default: 80
  type: integer
name:
  description: 此参数允许您覆盖摄像头的名称。
  required: false
  default: Hikvision Camera Motion Detection
  type: string
username:
  description: 访问您的 Hikvision 摄像头的用户名。
  required: false
  default: admin
  type: string
password:
  description: 访问您的 Hikvision 摄像头的密码。
  required: false
  default: 12345
  type: string
```
