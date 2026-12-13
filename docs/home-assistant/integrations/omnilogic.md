---
title: Hayward Omnilogic
ha_release: 0.116
ha_domain: omnilogic
ha_integration_type: hub
ha_category:
  - Pools & spas
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_platforms:
  - sensor
  - switch
description: 配置 Hayward OmniLogic 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Hayward Omnilogic

[Hayward OmniLogic](https://www.hayward-pool.com/shop/en/pools/omnilogic-i-auomni--1) 智能泳池和水疗（spa）技术控制。

目前 Home Assistant 支持以下设备类型：

- ***传感器（sensor）*** - 空气温度、水温、变频泵速度、加氯机设置、盐度、pH 值和 ORP
- ***开关（switch）*** - 所有继电器、水泵（单速、双速、变速）以及基于继电器的灯具。

## 配置

要将 Hayward Omnilogic hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=omnilogic)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=omnilogic) 按钮。

- 搜索 **Hayward Omnilogic** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 已知限制

- 当前版本仅支持传感器和开关。未来版本将加入灯具/热水器控制，用于控制 Colorlogic 灯具和泳池加热器。

## 调试集成

如果您在使用该集成时遇到问题，可以在日志中添加调试输出以帮助排查故障。

```yaml
logger:
  default: info
  logs:
    omnilogic: debug
    homeassistant.components.omnilogic: debug
```
