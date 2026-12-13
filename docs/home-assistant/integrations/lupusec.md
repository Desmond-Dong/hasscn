---
title: Lupus Electronics LUPUSEC
ha_release: 0.83
ha_domain: lupusec
ha_integration_type: hub
ha_category:
  - Alarm systems
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@majuss'
  - '@suaveolent'
ha_platforms:
  - alarm_control_panel
  - binary_sensor
  - switch
description: 将 Lupusec 家庭安防与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Lupus Electronics LUPUSEC

**Lupus Electronics LUPUSEC** 集成允许用户集成其 Lupusec 报警控制面板，并最终集成所有已连接的传感器和其他设备。有关 LUPUS-Electronics 安防系统的更多信息，请访问其[网站](https://www.lupus-electronics.de)。

支持的设备：

- Lupusec XT1
- Lupusec XT2 Plus
- Lupusec XT3

以下设备由底层的 `lupupy` Python 库支持，并已集成到 Home Assistant 中。

- **报警控制面板**：显示报警状态，并控制布防、撤防和在家模式。
- **二进制传感器**：显示二进制传感器（binary sensor）的状态。支持门磁、窗磁、水浸和烟雾传感器。
- **开关**：关闭和打开您的 Lupus 电源开关。

## 配置

要将 Lupus Electronics LUPUSEC hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lupusec)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=lupusec) 按钮。

- 搜索 **Lupus Electronics LUPUSEC** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
