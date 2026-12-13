---
title: Anel NET-PwrCtrl
ha_release: 0.30
ha_domain: anel_pwrctrl
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Plugs & switches
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - switch
description: 有关如何在 Home Assistant 中集成 ANEL PwrCtrl 开关的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Anel NET-PwrCtrl** 集成 集成允许您控制运行 6.x 及更早固件的 [ANEL PwrCtrl](https://en.anel.eu/index.htm?src=/produkte/produkte.htm) 设备。不支持运行 7.x 固件的 [ANEL PwrCtrl](https://en.anel.eu/index.htm?src=/produkte/produkte.htm) 设备。

支持的设备（已测试）：

- PwrCtrl HUT
- PwrCtrl Advanced
- PwrCtrl Advanced Power

要将此平台添加到您的安装中，请在您的 `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
switch:
  - platform: anel_pwrctrl
    host: IP_ADDRESS
    port_recv: PORT
    port_send: PORT
    username: USERNAME
    password: PASSWORD
```

```yaml
host:
  description: PwrCtrl 设备的 IP 地址或主机名。
  required: false
  type: string
port_recv:
  description: 设备接收数据的端口。
  required: true
  type: integer
port_send:
  description: 设备发送数据的端口。
  required: true
  type: integer
username:
  description: 设备的用户名。
  required: true
  type: string
password:
  description: 设备的密码。
  required: true
  type: string
```

:::note
如果未指定 **host**，该平台将尝试自动发现网络中所有在给定 **port_recv** 端口上监听的设备。
:::
