> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# BT Home Hub 5

此集成通过查看连接到基于 [BT Home Hub 5](https://en.wikipedia.org/wiki/BT_Home_Hub) 路由器的设备来提供设备在场检测（presence detection）。

要在您的安装中使用 BT Home Hub 5 路由器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: bt_home_hub_5
    host: 192.168.1.254
```

```yaml
host:
  description: 路由器的 IP 地址。
  required: false
  default: 192.168.1.254
  type: string
```

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/index.md)。
