---
title: devolo Home Control
ha_release: 0.110
ha_domain: devolo_home_control
ha_integration_type: hub
ha_category:
  - Smart home hubs
ha_iot_class: Local Push
ha_quality_scale: silver
ha_config_flow: true
ha_codeowners:
  - '@2Fake'
  - '@Shutgun'
ha_platforms:
  - binary_sensor
  - climate
  - cover
  - diagnostics
  - light
  - sensor
  - siren
  - switch
description: 将 devolo Home Control 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。
search: false
---

# devolo Home Control

[devolo](https://www.devolo.global) Home Control 是一个以 [Z-Wave 转 IP 网关](https://www.devolo.de/devolo-home-control-zentrale)为中心的 Z-Wave 生态系统。该集成允许您控制连接到网关的设备。

## 配置

要将 devolo Home Control hub 添加到您的 Home Assistant 实例，请使用此 My 按钮：

[![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=devolo_home_control)

<details>
<summary>手动配置步骤</summary>

如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：

- 浏览到您的 Home Assistant 实例。
- 转到 [![Open Settings > Devices & services in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/)。

- 在右下角，选择
  [![Open **Add integration** in your Home Assistant instance.](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=devolo_home_control) 按钮。

- 搜索 **devolo Home Control** 并选择它。
- 按照屏幕上的说明完成设置。

</details>

- **`Email / mydevolo ID`**：您在 mydevolo 注册中央单元时使用的电子邮件地址。
- **`Password`**：您的 mydevolo 账户密码。

:::note
您的 mydevolo 账户仅用于获取本地凭据。之后，只要网关在同一网络内，通信将完全在本地进行。
:::

## 支持的设备和功能

### 开关

该集成支持以下 Z-Wave 设备：

- devolo Metering Plug v1
- devolo Metering Plug v2
- devolo Switch FM
- Qubino Flush 1 Relay
- Qubino Flush 1D Relay
- Fibaro Wall Plug
- Fibaro Double Relay Switch

### 二进制传感器

该集成支持以下 Z-Wave 设备：

- devolo Door/Window Contact
- devolo Flood Sensor
- devolo Key-Fob Switch
- devolo Motion Sensor
- devolo Smoke Detector
- devolo Wall Switch
- Fibaro Floor Sensor
- Fibaro Motion Sensor
- Fibaro Smoke Sensor

该集成支持以下功能：

- 各种开关的过载报警传感器
- devolo 和 Qubino 嵌入式继电器的传感器 I2 和 I3

### 卷帘（Cover）

该集成支持以下 Z-Wave 设备：

- devolo Shutter FM
- Qubino Flush Shutter

### 温控（Climate）

该集成支持以下 Z-Wave 设备：

- devolo Radiator Thermostat
- Danfoss Living Connect Z Radiator Thermostat

### 灯（Lights）

该集成支持以下 Z-Wave 设备：

- devolo Dimmer FM
- Qubino Flush Dimmer

### 传感器（Sensor）

该集成支持以下功能：

- 支持该功能的 devolo 传感器的温度和亮度
- 支持该功能的 devolo 和 Qubino 设备的消耗量
- devolo Metering Plug v2 的电压

### 警笛（Siren）

该集成支持以下 Z-Wave 设备：

- devolo Siren

## 已知限制

该集成不支持添加和移除设备，因为本地 API 会拒绝这些操作。
如需添加或移除设备，请使用 devolo Home Control 应用或网页界面。

## 移除集成

该集成遵循标准的集成移除流程，无需额外步骤。

### 从 Home Assistant 中移除集成实例

1. 前往 [![Open **Settings** > **Devices & services** in your Home Assistant instance.](https://my.home-assistant.io/badges/integrations.svg)](https://my.home-assistant.io/redirect/integrations/) 并选择集成卡片。
2. 在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择**删除**。
   - 根据集成的不同，条目会列在以下标题之一下方：
     - **设备**
     - **集线器**
     - **服务**
     - **集成条目**
3. 要确认，请选择**删除**。
   - Home Assistant 还会删除该条目的设备和实体。
4. 如果 Home Assistant 要求你重启，请[重启 Home Assistant](/home-assistant/common-tasks/general/restarting/#restarting-home-assistant)。
5. 如果 Home Assistant 询问是否也删除应用凭据，请选择**移除**或**保留**。
   - 如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。
   - 要稍后删除它们，请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。
