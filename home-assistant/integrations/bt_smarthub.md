> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# BT Smart Hub

本集成通过查看连接到基于 [BT Smart Hub](https://en.wikipedia.org/wiki/BT_Smart_Hub) 的路由器的设备来提供在线检测（presence detection）。
该路由器有时也被称为 BT Home Hub 6。

据反馈，Plusnet Hub Two 也可以与本集成配合使用。

## 配置

要在你的安装中使用 BT Smart Hub 路由器，请将以下内容添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: bt_smarthub
```

```yaml
host:
  description: 路由器的 IP 地址
  default: 192.168.1.254
  required: false
  type: string
smarthub_model:
  description: 你的 BT Smarthub 1 或 2 的型号。如果省略此选项，将尝试自动检测集线器型号。
  required: false
  type: integer
```

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/index.md)。
