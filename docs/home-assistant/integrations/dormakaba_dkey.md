---
title: Dormakaba dKey
ha_release: 2023.3
ha_domain: dormakaba_dkey
ha_integration_type: device
ha_category:
  - Locks & access
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@emontnemery'
ha_platforms:
  - binary_sensor
  - lock
  - sensor
description: 关于如何将 Dormakaba dKey 门锁集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Dormakaba dKey

将 Dormakaba dKey 蓝牙低功耗（Bluetooth Low Energy）连接的门锁集成到 Home Assistant 中。

该集成仅支持通过蓝牙直接连接门锁。不支持通过 Dormakaba dKey 网关进行连接。

## 配置

要将 Dormakaba dKey device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dormakaba_dkey)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dormakaba_dkey) 按钮。

- 搜索 **Dormakaba dKey** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

除了门锁实体（entity）之外，每个添加的 dKey 门锁还将具有：
- 一个电池传感器
- 一个显示门是否打开的 binary_sensor
- 一个显示门锁锁舌位置的 binary_sensor

:::important
Dormakaba dKey 门锁目前无法与 USB 适配器或内置蓝牙模块配合使用，只有配置为允许主动连接的 [ESPHome 蓝牙代理](/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies) 才能可靠工作。
:::
