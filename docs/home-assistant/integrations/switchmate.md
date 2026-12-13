---
title: Switchmate SimplySmart Home
ha_release: 0.78
ha_domain: switchmate
ha_category:
  - Plugs & switches
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_codeowners:
  - '@danielhiversen'
  - '@qiz-li'
ha_platforms:
  - switch
description: 设置 Switchmate 开关的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Switchmate SimplySmart Home

**Switchmate SimplySmart Home** 集成 允许您控制 Switchmate [设备](https://www.mysimplysmarthome.com/products/switchmate-switches/)。

## 配置

要启用它，请将以下几行添加到您的 `configuration.yaml` 中：

```yaml
switch:
  - platform: switchmate
    mac: "cb:25:0b......"
```

```yaml
mac:
  description: 设备 MAC 地址。
  required: true
  type: string
name:
  description: 用于在前端显示该开关的名称。
  required: false
  type: string
flip_on_off:
  description: 用于翻转开/关状态的选项。
  required: false
  type: boolean
  default: false
```

该集成已通过 SwitchMate Lighting Control Rocker 和 SwitchMate Lighting Control Toggle 测试。
