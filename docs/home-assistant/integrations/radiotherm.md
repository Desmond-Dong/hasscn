---
title: Radio Thermostat
ha_release: 0.7.6
ha_domain: radiotherm
ha_integration_type: device
ha_category:
  - Thermostats & heating
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@vinnyfuria'
ha_platforms:
  - climate
  - switch
description: 在 Home Assistant 中集成 Radio Thermostat（3M Filtrete）温控器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Radio Thermostat

**Radio Thermostat** 集成可让您控制来自 [Radio Thermostat](https://www.radiothermostat.com/) 或 [3M Filtrete](https://www.filtrete.com/) 的温控器。您的温控器必须已安装 Wi-Fi 模块并连接到您的网络。

## 配置

要将 Radio Thermostat device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=radiotherm)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=radiotherm) 按钮。

- 搜索 **Radio Thermostat** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 时间同步

当集成加载时，如果设备当前不处于保持模式（hold mode），集成会自动同步时间，因为同步时间会禁用保持模式。

## 保持模式

如果您希望来自 Home Assistant 的温度设置覆盖温控器本身的温控计划，可以通过保持模式开关启用保持模式。

## 已知可正常工作的设备

- CT30 v1.75
- CT30 v1.92
- CT30 v1.94
- CT30 v1.99
- CT50 V1.09
- CT50 V1.88
- CT50 V1.92
- CT50 V1.94（也称为 Filtrete 3M50）
- CT80 Rev B1 V1.00
- CT80 Rev B2 V1.00
- CT80 Rev B2 V1.03
- CT80 Rev B2 V1.09

CT30 或 CT80 衍生的新型号应会被自动检测到，并且基本功能应可正常使用。
