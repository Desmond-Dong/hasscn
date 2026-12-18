> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# OpenALPR Cloud

Home Assistant 的 [OpenALPR](https://www.openalpr.com/) 集成 允许您处理摄像头拍摄的车牌。这使您可以根据车牌打开车库门或触发任何其他[自动化](/home-assistant/docs/automation/index.md)。

要在自动化规则中使用识别结果，
请查看[集成](/home-assistant/integrations/image_processing/index.md)页面。

### 配置

要启用 OPENALPR 集成，请将其添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
image_processing:
 - platform: openalpr_cloud
   api_key: YOUR_API_KEY
   region: eu
   source:
    - entity_id: CAMERA.GARAGE
```

```yaml
region:
  description: 国家或地区。支持的[取值](https://github.com/openalpr/openalpr/tree/master/runtime_data/config)列表。
  required: true
  type: string
api_key:
  description: 您需要来自 [OpenALPR Cloud](https://cloud.openalpr.com/) 的 API 密钥。
  required: true
  type: string
confidence:
  description: 交给 Home Assistant 处理所需的最低置信度百分比。
  required: false
  type: integer
  default: 80
source:
  description: 图像来源列表。
  required: true
  type: list
  keys:
    entity_id:
      description: 用于获取图片的摄像头实体 ID。
      required: true
      type: string
    name:
      description: 此参数允许您覆盖 OpenALPR 实体的名称。
      required: false
      type: string
```
