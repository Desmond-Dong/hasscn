---
title: EufyLife
ha_release: 2023.2
ha_domain: eufylife_ble
ha_integration_type: device
ha_category:
  - Health & wellbeing
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@bdr99'
ha_platforms:
  - sensor
description: 有关如何将您的 EufyLife 蓝牙设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# EufyLife

**EufyLife** 集成 集成允许您将 Eufy 智能体重秤与 Home Assistant 集成。

## 支持的设备

- [Smart Scale (T9140)](https://service.eufy.com/product-description/a085g000000Nm5FAAS)
- [Smart Scale A1 (T9120)](https://service.eufy.com/product-description/a08J1000000XqjzIAC)
- [Smart Scale C1 (T9146)](https://service.eufy.com/product-description/a085g000000NxQJAA0)
- [Smart Scale C20 (T9130)](https://service.eufy.com/product-description/a08J1000000XnJ9IAK/)
- [Smart Scale P1 (T9147)](https://service.eufy.com/product-description/a085g000000NxQIAA0)
- [Smart Scale P2 (T9148)](https://service.eufy.com/product-description/a085g000004wnz4AAA)
- [Smart Scale P2 Pro (T9149)](https://service.eufy.com/product-description/a085g000004wpGjAAI)
- [Smart Scale P3 (T9150)](https://service.eufy.com/product-description/a085g000004zMopAAE)

:::note
此集成不支持 P2、P2 Pro 和 P3 的 Wi-Fi 功能。它只能通过蓝牙连接到您的智能体重秤。
:::

## 功能

所有智能体重秤型号都提供一个重量传感器实体（entity）和一个实时重量传感器实体。实时重量实体在体重秤进行重量测量时会实时更新。重量实体仅在体重秤完成重量测量后才会更新为最终重量值。

Smart Scale P2 Pro 还提供一个心率传感器实体，用于显示体重秤最近一次测量的心率。

一旦 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作，EufyLife 集成将自动发现设备。或者，您可以按照以下步骤手动添加集成。

## 配置

要将 EufyLife device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=eufylife_ble)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=eufylife_ble) 按钮。

- 搜索 **EufyLife** 并选择它。
- 按照屏幕上的说明完成设置。

</details>
