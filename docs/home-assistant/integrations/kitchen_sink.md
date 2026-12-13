---
title: Everything but the Kitchen Sink
ha_release: 2023.2
ha_domain: kitchen_sink
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Cloud & developer tools
ha_iot_class: calculated
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
ha_platforms:
  - button
  - device_tracker
  - event
  - fan
  - image
  - infrared
  - lawn_mower
  - lock
  - notify
  - radio_frequency
  - sensor
  - switch
  - weather
description: 关于如何设置 Everything but the Kitchen Sink 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

**Kitchen Sink** 集成 集成包含各种杂项功能的演示。

它设置了一个演示环境，包含那些晦涩难懂或代表错误行为的功能，因此不希望出现在 `demo` 集成中。

要在 Home Assistant 中启用 `kitchen_sink` 集成 集成，请将以下部分添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。

```yaml
# Example configuration.yaml entry

kitchen_sink:
```
