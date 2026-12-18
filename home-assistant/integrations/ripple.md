> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Ripple

**Ripple** 集成 集成显示来自 [Ripple.com](https://ripple.com) 的 Ripple 钱包余额。

要将 Ripple 集成 添加到您的安装中，请在 `configuration.yaml` 文件中指定要监视的 ripple 地址。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: ripple
    address: "r3kmLJN5D28dHuH8vZNUZpMC43pEHpaocV"
```

```yaml
address:
  description: 要监视的 Ripple 钱包地址。
  required: true
  type: string
name:
  description: 前端中传感器使用的名称。
  required: false
  type: string
  default: Ripple Balance
```
