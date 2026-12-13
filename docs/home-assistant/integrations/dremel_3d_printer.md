---
title: Dremel 3D Printer
ha_release: 2023.7
ha_domain: dremel_3d_printer
ha_integration_type: device
ha_category:
  - Printers
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@tkdrob'
ha_platforms:
  - binary_sensor
  - button
  - camera
  - sensor
description: 如何将 Dremel 3D 打印机集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Dremel 3D Printer

[Dremel 3D 打印机](https://www.dremel.com/gn/en/digilab) 集成 允许您通过 Home Assistant 安装来监控您的 Dremel 3D 打印机及其进度。此集成目前仅支持 3D20、3D40 和 3D45。

## 配置

要将 Dremel 3D Printer device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dremel_3d_printer)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dremel_3d_printer) 按钮。

- 搜索 **Dremel 3D Printer** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
