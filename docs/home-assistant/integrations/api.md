---
title: Home Assistant API
ha_release: 0.7
ha_domain: api
ha_integration_type: system
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
description: 关于如何在 Home Assistant 中设置 RESTful API 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Home Assistant API** 集成 集成（integration）提供了一个 RESTful API，允许用户与无头（headless）运行的 Home Assistant 实例进行交互。此集成依赖于 [HTTP 集成](/home-assistant/integrations/http/)。

```yaml
# Example configuration.yaml entry
api:
```

有关使用该 API 的详细信息，请参阅“开发者”部分中的 [REST API](https://www.home-assistant.io/developers/rest_api/)。
