> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Arris TG2492LG

此 集成 允许您通过查看连接到 Arris TG2492LG 路由器的设备来检测是否有人在家。

这是由以下运营商提供的路由器之一：

- [Ziggo](https://www.ziggo.nl/)，荷兰的一家有线电视运营商，以 Ziggo Connectbox 的名称提供给其客户。
- [Virgin Media](https://www.virginmedia.com/)，英国和爱尔兰的一家有线电视运营商，以 Hub 3 的名称提供给其客户。

:::warning
该路由器会阻止管理员用户重复登录。当此平台处于活动状态时，这可能会导致访问路由器配置页面时出现问题。
:::

要在您的安装中使用此设备追踪器，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: arris_tg2492lg
    password: YOUR_ADMIN_PASSWORD
```

```yaml
host:
  description: 路由器的 IP 地址。默认值为 `192.168.178.1`。
  required: false
  type: string
password:
  description: 管理员账户的密码。
  required: true
  type: string
```

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/index.md)。
