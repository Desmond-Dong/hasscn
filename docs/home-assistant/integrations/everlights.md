---
title: EverLights
ha_release: 0.87
ha_domain: everlights
related:
  - docs: /docs/configuration/
  - title: 配置文件
ha_category:
  - Lighting systems
ha_iot_class: Local Polling
ha_quality_scale: legacy
ha_platforms:
  - light
description: 在 Home Assistant 中设置 EverLights 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

[EverLights](https://myeverlights.com/) 是安装在房屋檐槽或泛水板上的永久性圣诞灯。此集成可以将一个区域（zone）中的所有 LED 更改为单一颜色，或激活之前保存到控制盒中的图案。

### 配置详情

要启用 EverLights，请将以下几行添加到您的 `configuration.yaml` 文件中。
更改 `configuration.yaml` 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。  该集成现在显示在集成页面的 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 下方。其实体列在集成卡片本身以及 [![Open **Entities** in your Home Assistant instance.](https://my.home-assistant.io/badges/entities.svg)](https://my.home-assistant.io/redirect/entities/) 标签页上。

```yaml
# Example configuration.yaml entry
light:
  - platform: everlights
    hosts:
      - 192.168.1.123
      - 192.168.1.124
```

```yaml
hosts:
  description: EverLights 控制盒的 IP 地址。
  required: true
  type: list
```

### 效果

保存到控制盒中的 EverLights 图案可以通过 `light.turn_on` 动作的 effect 参数来激活。如果指定了效果，则颜色和亮度将被忽略。

### 限制

EverLights 控制盒的状态可以指示某个区域是否处于活动状态，但不会指示当前的颜色或图案。状态属性中的颜色和效果基于 `light.turn_on` 的最后一次执行。如果控制盒的调度器或其他应用进行了更改，则状态属性不会更新。
