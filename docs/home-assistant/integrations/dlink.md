---
title: D-Link Wi-Fi Smart Plugs
ha_release: 0.14
ha_domain: dlink
ha_integration_type: device
ha_category:
  - Plugs & switches
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@tkdrob'
ha_platforms:
  - switch
description: 有关如何将 D-Link 开关集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# D-Link Wi-Fi Smart Plugs

**D-Link Wi-Fi 智能插座** 集成 允许您控制 [D-Link Wi-Fi 智能插座](https://us.dlink.com/en/consumer/smart-home) 的状态。

## 配置

要将 D-Link Wi-Fi Smart Plugs device 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dlink)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=dlink) 按钮。

- 搜索 **D-Link Wi-Fi Smart Plugs** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

## 支持的设备

以下设备已经过测试：

- DSP-W215
- DSP-W110

密码：默认密码是配置卡上或设备背面的 PIN 码。

如果 D-Link Wi-Fi 智能插座无法正常工作，请使用旧版协议。这会启用对旧版固件协议的有限支持（已使用 v1.24、v1.26 测试）。功耗等数据将不可用。温度也会显示为冰点水平。

## 支持的功能

**D-Link Wi-Fi 智能插座** 集成 提供以下实体。

### 开关

该集成为每个 D-Link Wi-Fi 智能插座创建一个开关实体。

开关实体公开以下属性。使用旧版协议时这些属性不可用：

- **温度**：插座的内部温度。
- **总耗电量**：使用的总能量，单位为 kWh。
- **当前耗电量**：当前的功率消耗，单位为 W。
