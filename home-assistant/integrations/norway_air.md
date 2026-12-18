> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Om Luftkvalitet i Norge (Norway Air)

**Norway Air** 集成 会[查询](https://luftkvalitet.miljostatus.no/)由挪威气象研究所提供的挪威空气质量[数据源](https://api.met.no/weatherapi/airqualityforecast/0.1/documentation)。

要将空气质量 集成 添加到您的安装中，请在您的 `configuration.yaml` 文件中添加以下内容。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
air_quality:
  - platform: norway_air
```

```yaml
name:
  description: 传感器的附加名称。
  required: false
  type: string
  default: Air quality
forecast:
  description: 如果您想获取预报数据而不是当前数据，请将此项设置为您想要展望未来的小时数。
  required: false
  type: integer
latitude:
  description: 手动指定纬度。
  required: false
  type: float
  default: Provided by Home Assistant configuration
longitude:
  description: 手动指定经度。
  required: false
  type: float
  default: Provided by Home Assistant configuration
```
