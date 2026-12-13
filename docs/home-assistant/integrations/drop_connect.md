---
title: DROP
ha_domain: drop_connect
ha_release: 2024.1
ha_integration_type: hub
ha_category:
  - Meters & leak detection
  - Water treatment
ha_iot_class: Local Push
ha_config_flow: true
ha_codeowners:
  - '@ChandlerSystems'
  - '@pfrazer'
ha_platforms:
  - binary_sensor
  - select
  - sensor
  - switch
description: 有关如何将 DROP 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# DROP

**DROP** 集成通过本地 MQTT API 与 [DROP 智能水系统](https://dropconnect.com)设备建立连接。

### 支持的设备

目前 Home Assistant 支持以下 DROP 产品：

- **DROP Hub**：集中式的系统状态查看与控制。
- **Leak Detector**（漏水检测器）：报告家中检测到的漏水情况。
- **Softener**（软水机）：通过降低水的硬度来改善水质，并带有内置断水阀。
- **Filter**（过滤器）：通过去除污染物来改善水质，并带有内置断水阀。
- **Protection Valve**（保护阀）：自动断水并具备缓慢漏水检测功能。
- **Pump Controller**（水泵控制器）：FSG 压力开关的智能替代品。
- **RO Filter**（反渗透过滤器）：反渗透饮用水过滤。
- **Salt Sensor**（盐量传感器）：当软水机盐水箱中的盐量过低时发出提醒。
- **Alert**（警报器）：同时监测集水坑中的水位以及集水泵的电力供应。

### 前提条件

要在 Home Assistant 中使用 DROP，您必须已经配置好 [MQTT](/home-assistant/integrations/mqtt/) 平台。

要启用 DROP 集成，请使用 DROP Connect 应用将您的 DROP Hub 连接到您的 MQTT broker：

- 启动 DROP Connect 应用并连接到您的 DROP Hub。
- 在 **System > Advanced** 页面的 **Hub Network Settings** 部分，点击 **Configure MQTT** 按钮。
- 输入 MQTT broker 的地址、端口号、用户名和密码。
- 点击 **Connect**，并确认 DROP Hub 已连接到 MQTT broker。

一旦 DROP Hub 连接到您的 MQTT broker，DROP 系统中的设备就应该会被 Home Assistant 自动发现。

<details>
<summary>手动配置步骤</summary>

- 打开您的 Home Assistant 实例。
- 前往 **[![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)**。
- 设置新发现的设备。

</details>

:::important
DROP Hub 所使用的 MQTT broker 地址和端口必须与 Home Assistant MQTT 集成中配置的相同。
:::
