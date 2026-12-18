> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# World Tides

**World Tides** 集成 使用来自 [World Tides](https://www.worldtides.info/) 的详细信息，为世界上任何地点提供潮汐预测信息。

## 设置

在 [https://www.worldtides.info/](https://www.worldtides.info/) 上从您的账户获取 API 密钥。

## 配置

要使用此 集成，请将以下内容添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: worldtidesinfo
    api_key: YOUR_API_KEY
```

```yaml
api_key:
  description: 您的 API 密钥。
  required: true
  type: string
name:
  description: 在前端中使用的名称。
  required: false
  type: string
  default: WorldTidesInfo
latitude:
  description: 要显示潮汐的位置的纬度。
  required: false
  type: float
  default: "您的 `configuration.yaml` 文件中的纬度。"
longitude:
  description: 要显示潮汐的位置的经度。
  required: false
  type: float
  default: "您的 `configuration.yaml` 文件中的经度。"
```
