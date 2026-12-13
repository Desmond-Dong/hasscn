---
title: LIVISI Smart Home
ha_release: 2022.12
ha_domain: livisi
ha_integration_type: hub
ha_category:
  - Smart home hubs
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@StefanIacobLivisi'
  - '@planbnet'
ha_platforms:
  - binary_sensor
  - climate
  - switch
description: 访问并控制您的 LIVISI Smart Home Controller（SHC）及其连接的 RWE/innogy 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# LIVISI Smart Home

**LIVISI Smart Home** 集成 允许您将 LIVISI Smart Home Controller（SHC）连接到 Home Assistant。SHC 可以控制连接到它的 RWE/innogy 兼容设备。

目前该集成（integration）支持以下设备：

- 室内智能插座（Indoor Smart Plug，PSS）
- 嵌入式开关（Inwall Switch，ISSx）
- 室外智能插座（Outdoor Smart Plug，PSSO）
- 房间供暖控制（Room Heating Control，VRCC），包括对物理供暖设备的支持，例如散热器恒温器（Radiator Thermostat，RSTx）、房间恒温器（Room Thermostat，WRT）或地暖控制（Floor Heating Control，FSC8）
- 墙壁开关（Wall Switches，ISS、ISS2）
- 门窗传感器（Window-Door Sensor，WDS）

## 前提条件

此集成仅与 LIVISI SmartHome 的本地版本通信。

要激活本地 SmartHome 功能，请使用 LIVISI App，前往 **Settings**（设置）>> **General Settings**（常规设置）>> **Local SmartHome**（本地 SmartHome），然后点击 **Activate**（激活）。

更多信息请访问 [LIVISI Community](https://community.livisi.de)。

## 配置

要将 LIVISI Smart Home hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=livisi)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=livisi) 按钮。

- 搜索 **LIVISI Smart Home** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

### 额外配置

当前集成无法自动发现您的 SHC，需要手动配置。您需要提供控制器的 IP 地址和本地密码。

## 设备发现

所有设备都会被集成自动发现并纳入。如果您在 LIVISI SmartHome 中添加了新设备，该设备将在几分钟后自动出现在 Home Assistant 中。
