> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Harman Kardon AVR

**Harman Kardon AVR** 集成 允许您从 Home Assistant 控制 Harman Kardon 网络接收机。

支持的设备：

- Harman Kardon AVR-151S
- 其他 Harman Kardon AVR 接收机（未经测试）

要将 Harman Kardon 网络接收机添加到您的安装中，请在您的 `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
media_player:
  - platform: harman_kardon_avr
    host: IP_ADDRESS
```

```yaml
host:
  description: 设备的 IP 地址，例如 192.168.1.32。
  required: true
  type: string
name:
  description: 设备的名称。如果未设置，则使用 Harman Kardon AVR。
  required: false
  default: Harman Kardon AVR
  type: string
port:
  description: 与接收机通信的端口。如果未设置，则使用 10025。
  required: false
  default: 10025
  type: integer
```

一些注意事项：

- 最新的固件会在一定时间后自动关闭 AVR。此时 AVR 将不再出现在网络上，因此 'on' 命令将无法工作。
- AVR 没有用于确定音量、静音或播放状态的端点，因此如果使用遥控器，HA 将无法获知设备的新状态。
