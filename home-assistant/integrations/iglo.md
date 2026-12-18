> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# iGlo

**iGlo** 集成 允许你将 [iGlo 灯](https://www.youtube.com/watch?v=oHTS9ji_v-s) 集成到 Home Assistant 中。

要在你的安装中使用 iGlo 灯，请将以下内容添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
light:
  - platform: iglo
    host: 192.168.1.10
```

```yaml
host:
  required: true
  description: 用于连接该灯的 IP 地址。
  type: string
name:
  required: false
  description: 该灯的名称。
  default: iGlo Light
  type: string
port:
  required: false
  description: 用于连接该灯的端口。
  default: 8080
  type: integer
```
