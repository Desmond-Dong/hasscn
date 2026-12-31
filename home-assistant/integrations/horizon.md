> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Unitymedia Horizon HD Recorder

**Unitymedia Horizon HD Recorder** 集成 允许您从 Home Assistant 控制 [Unitymedia](https://www.unitymedia.de) Horizon HD Recorder。

要将 Horizon HD Recorder 添加到您的安装中，请在您的 `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
media_player:
  - platform: horizon
    host: 192.168.0.127
```

```yaml
host:
    description: 设备的主机名或地址。
    required: true
    type: string
  port:
    description: 要连接的设备端口。
    required: false
    type: integer
  name:
    description: 在前端中使用的设备名称。
    required: false
    type: string
```

#### Horizon HD Recorder 的准备工作

需要在 Horizon 接收机的设置菜单中启用家庭网络（"Heimnetzwerk"）服务。设置好媒体库（"Medienbibliothek"）后，我们就可以判断设备是开启还是关闭状态。否则，该集成将无法启动。
