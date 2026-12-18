> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Ambient Radio Weather Network

**Ambient Radio Weather Network** 集成 是 [Ambient Radio Weather Network](https://github.com/sdague/arwn) 项目的客户端。它收集气象站数据，并将其发布到 MQTT 子树中。

要使用您的 ARWN 设置，您必须已经配置了 [MQTT](/home-assistant/integrations/mqtt/index.md) 平台。然后将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: arwn
```

目前，所有温度、气压、湿度、降雨和风速传感器都会被显示。
