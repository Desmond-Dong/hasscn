---
title: AirTouch 4
ha_release: 2021.9
ha_domain: airtouch4
ha_integration_type: device
ha_category:
  - Heat pumps & air conditioning
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@samsinnamon'
ha_platforms:
  - climate
description: 将 AirTouch 4 空调控制器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# AirTouch 4

**AirTouch 4** 集成 允许您控制使用 [AirTouch 4](https://www.airtouch.net.au/airtouch/airtouch-4/) 控制器的管道式空调系统。目前，此集成仅支持配备独立温度控制（ITC）模块的 AirTouch 4 控制器。

## 配置

要将 AirTouch 4 device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airtouch4)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=airtouch4) 按钮。

- 搜索 **AirTouch 4** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 实体

### 气候

该 集成 将为每个受温度控制的 zone 创建一个气候 实体。
