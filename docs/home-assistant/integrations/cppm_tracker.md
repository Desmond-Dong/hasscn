---
title: Aruba ClearPass
ha_release: 0.90
ha_domain: cppm_tracker
ha_category:
  - Network presence
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - device_tracker
description: 将 Aruba ClearPass 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

此集成允许您通过查看连接到 [Aruba Clearpass](https://www.arubanetworks.com/products/security/network-access-control/) 的设备来检测是否在场。

支持的平台（已测试）：

- Aruba ClearPass 6.7.5

:::important
您必须先在[这里](https://www.arubanetworks.com/techdocs/ClearPass/6.6/Guest/Content/AdministrationTasks1/CreateEditAPIclient.htm)创建一个 API 客户端。
:::

要在您的安装中使用此设备追踪器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: cppm_tracker
    host: clearpass.server.org
    client_id: clearpassapi
    api_key: 00000004qyO513hTdCfjIO2ZWWnmex8QZ5000000000
```

```yaml
host:
  description: "ClearPass 服务器的 IP 地址或主机名，例如 `clearpass.server.com`。"
  required: true
  type: string
client_id:
  description: "来自 API Clients 页面的客户端 ID。"
  required: true
  type: string
api_key:
  description: "来自 API Clients 页面的密钥。"
  required: true
  type: string
```

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。
