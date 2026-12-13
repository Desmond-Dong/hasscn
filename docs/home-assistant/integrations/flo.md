---
title: Flo
ha_domain: flo
ha_release: 0.115
ha_integration_type: hub
ha_category:
  - Meters & leak detection
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@dmulcahey'
ha_platforms:
  - binary_sensor
  - sensor
  - switch
description: 如何将 Flo by Moen 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Flo

**Flo** 集成 将 [Flo by Moen 智能断水阀](https://www.moen.com/flo) 集成到 Home Assistant 中。

目前 Home Assistant 中支持以下设备类型：

- **二进制传感器**：报告是否存在任何警报。
- **传感器**：报告设备的系统模式、水流量、温度、水压和每日用水量。
- **开关**：允许您打开和关闭断水设备上的阀门。

## 配置

要将 Flo hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=flo)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=flo) 按钮。

- 搜索 **Flo** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。
