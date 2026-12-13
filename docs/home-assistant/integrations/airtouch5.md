---
title: AirTouch 5
ha_release: 2024.2
ha_domain: airtouch5
ha_integration_type: hub
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@danzel'
ha_platforms:
  - climate
  - cover
description: 有关如何将 AirTouch 5 空调控制器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# AirTouch 5

**AirTouch 5** 集成 允许您控制使用 [AirTouch 5](https://www.airtouch.net.au/smart-air-conditioning/airtouch-5/) 控制器的管道式空调系统。

## 配置

要将 AirTouch 5 hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airtouch5)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airtouch5) 按钮。

- 搜索 **AirTouch 5** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 实体

### 空调（Climate）

该集成将为每台空调机组和每个区域创建一个空调（climate）实体。

### 窗帘（Cover）

每个区域都有一个窗帘（cover）实体来表示风门的状态。

:::note
不建议在装有温度传感器的区域手动调节风门，因为 AirTouch 5 会自动控制风门。
:::
