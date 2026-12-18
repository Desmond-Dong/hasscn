> For AI agents: the complete documentation index is available at /llms.txt, the full documentation bundle is available at /llms-full.txt.

# Baidu

**Baidu** 集成 使用 [Baidu TTS 引擎](https://cloud.baidu.com/product/speech/tts) 以自然流畅的语音朗读文本。

## 配置

要开始使用，请将以下行添加到你的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/index.md#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open Entities in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
#Example configuration.yaml entry
tts:
  - platform: baidu
    app_id: YOUR_APPID
    api_key: YOUR_APIKEY
    secret_key: YOUR_SECRETKEY
```

```yaml
app_id:
  description: 使用此服务所需的 App ID，必须已在 Baidu 注册。
  required: true
  type: string
api_key:
  description: 来自 Baidu 的 API key。
  required: true
  type: string
secret_key:
  description: 来自 Baidu 的 secret key。
  required: true
  type: string
speed:
  description: 音频速度，范围为 0 到 9。
  required: false
  type: integer
  default: 5
pitch:
  description: 音频音调，范围为 0 到 9。
  required: false
  type: integer
  default: 5
volume:
  description: 音频音量，范围为 0 到 15。
  required: false
  type: integer
  default: 5
person:
  description: 语音类型。可从 0、1、3、4、5、103、106、110 或 111 中选择一个。
  required: false
  type: integer
  default: 0
```

目前，`zh` 是唯一支持的语言，因此也是默认值。
