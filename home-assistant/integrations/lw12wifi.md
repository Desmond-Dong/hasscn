> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# LAGUTE LW-12

**LAGUTE LW-12** 集成 支持 Lagute LW-12 Wifi LED 控制器。

## 配置

要启用这些灯，请在您的 `configuration.yaml` 文件中添加以下几行。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
light:
  - platform: lw12wifi
    host: IP_ADDRESS_CONTROLLER
```

```yaml
host:
  description: 要控制的 LW-12 LED 灯带的主机名或 IP 地址。
  required: true
  type: string
port:
  description: 某些 LW-12 控制器固件版本监听不同的端口。
  required: false
  type: integer
  default: 5000
name:
  description: 在前端中使用的名称。
  required: false
  type: string
  default: LW-12 FC
```
