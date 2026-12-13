---
title: EnergyFlip
ha_release: 2021.2
ha_domain: huisbaasje
ha_integration_type: device
ha_category:
  - Meters & monitoring
ha_iot_class: Cloud Polling
ha_config_flow: true
ha_codeowners:
  - '@dennisschroer'
  - '@DieEneSchrodinger'
ha_platforms:
  - sensor
description: 将 EnergyFlip 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# EnergyFlip

**EnergyFlip**（前身为 Huisbaasje）集成 允许您追踪由安装在电表上的监测设备采集的能耗数据。

## 配置

要将 EnergyFlip device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=huisbaasje)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=huisbaasje) 按钮。

- 搜索 **EnergyFlip** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 传感器

该集成提供以下传感器：

- 当前用电功率
- 今日总用电量
- 当前燃气用量
- 今日总燃气用量
