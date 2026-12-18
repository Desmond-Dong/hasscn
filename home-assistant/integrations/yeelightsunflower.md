> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Yeelight Sunflower

**Yeelight Sunflower** 集成 允许您通过 Home Assistant 控制 Yeelight Sunflower 灯泡。

:::note
"Yeelight Sunflower" 灯泡与 "Yeelight WiFi" 灯泡并不相同。
:::

要启用您的灯具，请将以下几行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
light:
  - platform: yeelightsunflower
    host: 192.168.1.59
```

```yaml
host:
  description: 您的 Yeelight Sunflower 网关的 IP 地址。
  required: true
  type: string
```

:::note
当网关加载后，您的灯具将显示为设备，其实体名称中会包含它们的 Zigbee ID。
:::
