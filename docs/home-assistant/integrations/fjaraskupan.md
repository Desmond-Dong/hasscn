---
title: Fjäråskupan
ha_release: 2021.9
ha_domain: fjaraskupan
ha_integration_type: hub
ha_category:
  - Cooking
  - Fans & ventilation
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@elupus'
ha_platforms:
  - binary_sensor
  - button
  - fan
  - light
  - number
  - sensor
description: 配置 fjäråskupan 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Fjäråskupan

[Fjäråskupan](https://fjaraskupan.se/) 允许您控制配备蓝牙的厨房抽油烟机。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器
- 按钮
- 风扇
- 灯光

该集成支持控制厨房抽油烟机的风扇转速、灯光以及烹饪后定时器。

## 配置

要将 Fjäråskupan hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fjaraskupan)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=fjaraskupan) 按钮。

- 搜索 **Fjäråskupan** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 按钮

该集成提供了一个**重置油脂过滤器**按钮。清洁油脂过滤器后，按下该按钮以清除抽油烟机上的过滤器指示灯。

## 调试集成

如果您在使用该集成时遇到问题，可以在日志中添加调试输出。

```yaml
logger:
  default: info
  logs:
    homeassistant.components.fjaraskupan: debug
```
