> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Taps Aff

**Taps Aff** 集成 通过 [Taps Aff](https://www.taps-aff.co.uk/) 为英国境内指定位置提供“Taps Aff”状态。

## 配置

要启用此 集成，请将以下几行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: tapsaff
    location: glasgow
```

```yaml
location:
  description: Taps Aff 的位置。必须配置为英国邮编或城市才能正常工作。
  required: true
  type: string
name:
  description: 显示此传感器时使用的名称。
  required: false
  type: string
  default: Taps Aff
```
