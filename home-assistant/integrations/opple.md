> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Opple

**Opple** 集成 允许您控制 Opple 智能灯具的状态。

该平台支持所有支持 Wi-Fi 的 Opple 灯具，或可以通过 App 控制的灯具。

要在您的安装中使用 Opple 灯具，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
light:
  - platform: opple
    name: LIGHT_NAME
    host: IP_ADDRESS
```

```yaml
name:
  description: 显示此灯具时使用的名称。
  required: false
  type: string
  default: opple light
host:
  description: "您的 Opple 灯具的 IP 地址，例如 `192.168.0.21`。"
  required: true
  type: string
```
