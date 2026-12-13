---
title: ThingSpeak
ha_release: 0.32
ha_domain: thingspeak
ha_category:
  - Web & data connectors
ha_iot_class: Cloud Push
ha_quality_scale: legacy
description: 在 ThingSpeak 中记录一个实体 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**ThingSpeak** 集成 让 Home Assistant 与 [ThingSpeak API](https://thingspeak.mathworks.com/) 进行通信。
目前，它一次只能记录一个实体，非常适合测试用途。如需长期存储，你应该使用 [InfluxDB 集成](/home-assistant/integrations/influxdb/)。

## 配置

你需要在 ThingSpeak 上创建一个[新频道](https://thingspeak.mathworks.com/channels/new)，并从你想使用的频道的 "API Keys" 标签页中获取你的 Write API Key。

要在你的安装中设置 ThingSpeak 集成，请将以下内容添加到你的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
thingspeak:
  api_key: MY_API_KEY
  id: 1337
  whitelist: sensor.yr_temperature
```

```yaml
api_key:
  description: 你的 ThingSpeak 频道 Write API 密钥。
  required: true
  type: string
id:
  description: 你想要的 ThingSpeak 频道的 ID。
  required: true
  type: integer
whitelist:
  description: 其状态应发送到该频道的实体名称。
  required: true
  type: string
```
