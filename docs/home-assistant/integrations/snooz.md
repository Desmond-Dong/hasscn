---
title: Snooz
ha_release: 2022.11
ha_domain: snooz
ha_integration_type: device
ha_category:
  - Health & wellbeing
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@AustinBrunkhorst'
ha_platforms:
  - fan
description: 关于如何将 SNOOZ 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# Snooz

将 [SNOOZ](https://getsnooz.com/) 设备集成到 Home Assistant 中。

## 配置

要将 Snooz device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=snooz)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=snooz) 按钮。

- 搜索 **Snooz** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

启用 [蓝牙](/home-assistant/integrations/bluetooth) 集成并正常工作后，SNOOZ 集成会自动发现设备。

## 支持的设备

- [SNOOZ White Noise Machine](https://getsnooz.com/products/snooz-white-noise-machine)
- [SNOOZ Pro](https://getsnooz.com/products/snooz-pro-white-noise-machine)
- [SNOOZ Breez](https://getsnooz.com/products/snooz-breez-smart-bedroom-fan-sound-machine)

## 设置

设备被发现后，需要将其置于配对模式才能完成设置。

### 进入配对模式

1. 确保设备未连接到移动应用或任何其他蓝牙控制器。
2. 按住电源按钮，直到所有按钮开始闪烁（约 5 秒）。

<p class='img'>
  <img src='/home-assistant/images/integrations/snooz/pairing_mode.jpg' alt='SNOOZ White Noise Machine 的俯视图，突出显示了电源按钮。'>
</p>

## 支持的功能

**Snooz** 集成提供以下实体（entity）。

### 风扇

设备以风扇（fan）实体的形式呈现，并与设备保持持久连接。

风扇速度百分比映射到设备的音量级别。

:::note
低于 10 的速度百分比没有效果——它们在设备上都映射为值 1。
:::

## 动作列表

此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅[动作参考](/home-assistant/actions/)。

## 已知限制

- 在所有型号上，该集成仅控制声音（开/关和音量）。声音以风扇实体的形式呈现，其中风扇速度用于设置音量。
- 在 SNOOZ Breez 上，目前尚不支持制冷风扇和夜灯。
