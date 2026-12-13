---
title: Elgato Avea
ha_release: 0.97
ha_domain: avea
ha_integration_type: device
ha_category:
  - Bulbs & lamps
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@pattyland'
ha_platforms:
  - light
description: 将 Elgato Avea 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Elgato Avea

**Elgato Avea** 集成 允许您通过 Home Assistant 控制 Avea 蓝牙灯泡。

## 支持的设备

- Elgato Avea 灯泡

## 配置

要将 Elgato Avea device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=avea)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=avea) 按钮。

- 搜索 **Elgato Avea** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

启用 [Bluetooth](/home-assistant/integrations/bluetooth) 集成并正常工作后，Elgato Avea 集成会自动发现灯泡。如果灯泡未被自动发现，您可以手动添加该集成，并通过蓝牙地址进行选择。
